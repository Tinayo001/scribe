import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Link2,
  Image,
  Eye,
  Save,
  Send,
} from 'lucide-react';
import { toast } from "sonner";

export function CreatePost({ onBack, onPublish }) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [content, setContent] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [tags, setTags] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);

  const contentRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'b':
            e.preventDefault();
            handleFormat('bold');
            break;
          case 'i':
            e.preventDefault();
            handleFormat('italic');
            break;
          case 'u':
            e.preventDefault();
            handleFormat('underline');
            break;
          case 's':
            e.preventDefault();
            handleSaveDraft();
            break;
          default:
            break;
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [content]);

  const handleFormat = (formatType) => {
    const textarea = contentRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    const before = content.substring(0, start);
    const after = content.substring(end);

    let newText = '';
    switch (formatType) {
      case 'bold':
        newText = `**${selectedText}**`;
        break;
      case 'italic':
        newText = `*${selectedText}*`;
        break;
      case 'underline':
        newText = `<u>${selectedText}</u>`;
        break;
      case 'quote':
        newText = `> ${selectedText}`;
        break;
      case 'list':
        newText = `- ${selectedText}`;
        break;
      case 'numbered':
        newText = `1. ${selectedText}`;
        break;
      case 'link':
        newText = `[${selectedText}](url)`;
        break;
      default:
        newText = selectedText;
        break;
    }

    const updatedContent = before + newText + after;
    setContent(updatedContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + newText.length, start + newText.length);
    }, 0);
  };

  const handleImageUpload = async (event) => {
    const files = event.target.files;
    if (files) {
      const token = localStorage.getItem('authToken');
      if (!token) {
        toast.error('Please login to upload images');
        return;
      }
      for (const file of files) {
        const formData = new FormData();
        formData.append('image', file);
        try {
          const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/posts/upload-image`, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
            },
            body: formData,
          });
          console.log('Image upload response status:', response.status);
          if (!response.ok) {
            const errorText = await response.text();
            console.error('Image upload error:', errorText);
            throw new Error(`Failed to upload image: ${response.status}`);
          }
          const { imageUrl } = await response.json();
          setUploadedImages((prev) => [...prev, imageUrl]);
          setContent((prev) => prev + `\n\n![Image](${imageUrl})\n\n`);
          toast.success('Image uploaded successfully!');
        } catch (error) {
          console.error('Error uploading image:', error);
          toast.error('Failed to upload image', {
            description: error.message || 'Please try again later.',
          });
        }
      }
      event.target.value = '';
    }
  };

  const makeRequest = async (postData, isDraft = false) => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      throw new Error('Please login to save posts');
    }
    console.log('=== FRONTEND DEBUG ===');
    console.log('API URL:', `${import.meta.env.VITE_API_BASE_URL}/posts`);
    console.log('Token exists:', !!token);
    console.log('Post data:', postData);
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/posts`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData),
    });
    console.log('Response status:', response.status);
    console.log('Response ok:', response.ok);
    const responseText = await response.text();
    console.log('Raw response:', responseText);
    if (!response.ok) {
      let errorData;
      try {
        errorData = JSON.parse(responseText);
      } catch (e) {
        errorData = { message: responseText || `Request failed with status ${response.status}` };
      }
      console.error('Error response:', errorData);
      throw new Error(errorData.message || `Failed to ${isDraft ? 'save draft' : 'publish post'}: ${response.status}`);
    }
    let data;
    try {
      data = JSON.parse(responseText);
    } catch (e) {
      throw new Error('Invalid response format from server');
    }
    return data;
  };

  const handleSaveDraft = async () => {
    if (!title.trim() && !content.trim()) {
      toast.error('Cannot save empty draft', {
        description: 'Please add a title or content before saving.',
      });
      return;
    }
    setIsSavingDraft(true);
    try {
      const postData = {
        title: title.trim() || 'Untitled Draft',
        subtitle: subtitle?.trim() || '',
        content: content.trim(),
        tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean),
        isDraft: true,
      };
      const result = await makeRequest(postData, true);
      toast.success('Draft saved successfully!', {
        description: 'Your post has been saved as a draft.',
      });
      console.log('Draft saved:', result);
    } catch (error) {
      console.error('Error saving draft:', error);
      toast.error('Failed to save draft', {
        description: error.message || 'Please try again later.',
      });
    } finally {
      setIsSavingDraft(false);
    }
  };

  const handlePublish = async () => {
    if (!title.trim()) {
      toast.error('Title required', {
        description: 'Please add a title before publishing your post.',
      });
      return;
    }
    if (!content.trim()) {
      toast.error('Content required', {
        description: 'Please add some content before publishing your post.',
      });
      return;
    }
    setIsPublishing(true);
    try {
      const postData = {
        title: title.trim(),
        subtitle: subtitle?.trim() || '',
        content: content.trim(),
        tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean),
        isDraft: false,
      };
      const result = await makeRequest(postData, false);
      toast.success('Post published successfully!', {
        description: 'Your post is now live and visible to readers.',
      });
      setTitle('');
      setSubtitle('');
      setContent('');
      setTags('');
      setUploadedImages([]);
      if (onPublish) {
        onPublish(result.data);
      }
      setTimeout(() => {
        onBack();
      }, 1500);
    } catch (error) {
      console.error('Error publishing post:', error);
      toast.error('Failed to publish post', {
        description: error.message || 'Please try again later.',
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const formatContent = (text) => {
    if (!text) return '';
    let formatted = text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(/<u>(.*?)<\/u>/g, '<span class="underline">$1</span>')
      .replace(/^> (.*?)$/gm, '<blockquote class="border-l-4 border-gray-300 pl-4 my-4 italic text-gray-600">$1</blockquote>')
      .replace(/^- (.*?)$/gm, '<li class="ml-6 list-disc">$1</li>')
      .replace(/^1\. (.*?)$/gm, '<li class="ml-6 list-decimal">$1</li>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:underline transition-colors" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="w-full max-w-3xl mx-auto rounded-xl my-6 shadow-lg" />')
      .replace(/\n\n/g, '</p><p class="mb-4">')
      .replace(/\n/g, '<br>');
    return `<p class="mb-4">${formatted}</p>`;
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-300 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900 transition"
              aria-label="Back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <h1 className="text-lg font-medium">Create New Post</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setIsPreview(!isPreview)}
              className="flex items-center space-x-2 border border-gray-300 rounded px-3 py-1 text-sm hover:bg-gray-100 transition"
              aria-pressed={isPreview}
            >
              <Eye className="w-4 h-4" />
              <span>{isPreview ? 'Edit' : 'Preview'}</span>
            </button>
            <button
              type="button"
              onClick={handleSaveDraft}
              disabled={isSavingDraft}
              className="flex items-center space-x-2 border border-gray-300 rounded px-3 py-1 text-sm hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              <span>{isSavingDraft ? 'Saving...' : 'Save Draft'}</span>
            </button>
            <button
              type="button"
              onClick={handlePublish}
              disabled={isPublishing}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded px-3 py-1 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              <span>{isPublishing ? 'Publishing...' : 'Publish'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {!isPreview ? (
          <>
            {/* Title and Subtitle */}
            <div className="space-y-4 mb-8">
              <input
                type="text"
                placeholder="Post title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-3xl font-bold w-full border-0 bg-transparent p-0 h-auto focus:outline-none focus:ring-0 placeholder-gray-400"
              />
              <input
                type="text"
                placeholder="Subtitle (optional)"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="text-xl text-gray-500 w-full border-0 bg-transparent p-0 h-auto focus:outline-none focus:ring-0 placeholder-gray-400"
              />
              <hr className="border-gray-300" />
            </div>

            {/* Formatting Toolbar */}
            <div className="mb-6 p-4 border border-gray-200 rounded-md bg-gray-50 flex flex-wrap items-center gap-2">
              {/* Bold, Italic, Underline */}
              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  onClick={() => handleFormat('bold')}
                  className="h-8 w-8 p-0 flex items-center justify-center hover:bg-gray-200 rounded"
                  aria-label="Bold (Ctrl+B)"
                >
                  <Bold className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleFormat('italic')}
                  className="h-8 w-8 p-0 flex items-center justify-center hover:bg-gray-200 rounded"
                  aria-label="Italic (Ctrl+I)"
                >
                  <Italic className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleFormat('underline')}
                  className="h-8 w-8 p-0 flex items-center justify-center hover:bg-gray-200 rounded"
                  aria-label="Underline (Ctrl+U)"
                >
                  <Underline className="w-4 h-4" />
                </button>
              </div>

              <div className="border-l border-gray-300 h-6 mx-2" />

              {/* Quote, List, Numbered, Link */}
              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  onClick={() => handleFormat('quote')}
                  className="h-8 w-8 p-0 flex items-center justify-center hover:bg-gray-200 rounded"
                  aria-label="Quote"
                >
                  <Quote className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleFormat('list')}
                  className="h-8 w-8 p-0 flex items-center justify-center hover:bg-gray-200 rounded"
                  aria-label="Bullet List"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleFormat('numbered')}
                  className="h-8 w-8 p-0 flex items-center justify-center hover:bg-gray-200 rounded"
                  aria-label="Numbered List"
                >
                  <ListOrdered className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleFormat('link')}
                  className="h-8 w-8 p-0 flex items-center justify-center hover:bg-gray-200 rounded"
                  aria-label="Add Link"
                >
                  <Link2 className="w-4 h-4" />
                </button>
              </div>

              <div className="border-l border-gray-300 h-6 mx-2" />

              {/* Add Image */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="h-8 flex items-center px-3 space-x-2 rounded hover:bg-gray-200 border border-gray-300"
                aria-label="Upload Image"
              >
                <Image className="w-4 h-4" />
                <span>Add Image</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {/* Content Editor */}
            <div className="space-y-6">
              <textarea
                ref={contentRef}
                placeholder={`Start writing your story...
Use **bold** for bold text
Use *italic* for italic text
Use > for quotes
Use - for bullet points
Use 1. for numbered lists
Use [text](url) for links
Click 'Add Image' to upload images to your story.`}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[500px] w-full border-0 bg-transparent resize-none focus:outline-none focus:ring-0 text-lg leading-relaxed p-0"
              />

              {/* Tags */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-900">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. technology, programming, web development"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full rounded border border-gray-300 bg-gray-50 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </>
        ) : (
          <article className="prose prose-lg max-w-none">
            <h1 className="text-4xl font-bold mb-4">{title || 'Untitled'}</h1>
            {subtitle && <h2 className="text-xl text-gray-500 mb-8">{subtitle}</h2>}
            <hr className="mb-8 border-gray-300" />
            <div
              className="text-lg leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: formatContent(content || 'Start writing your story...') }}
            />
            {tags && (
              <section className="mt-8 pt-8 border-t border-gray-300">
                <div className="flex flex-wrap gap-2">
                  {tags
                    .split(',')
                    .map((tag) => tag.trim())
                    .filter(Boolean)
                    .map((tag, index) => (
                      <span
                        key={index}
                        className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                </div>
              </section>
            )}
          </article>
        )}
      </main>
    </div>
  );
}


