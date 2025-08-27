import React, { useState } from "react";
import { PenTool, Search, Bell, Settings, LogOut, Plus } from "lucide-react";

// Pure React + Tailwind UI Components

function Button({
  type = "button",
  variant = "default",
  size = "md",
  disabled = false,
  onClick,
  className = "",
  children,
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    default: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500",
    ghost:
      "bg-transparent hover:bg-gray-100 text-gray-900 focus:ring-gray-500 border border-transparent",
  };
  const sizes = {
    md: "px-4 py-2 text-sm",
    sm: "px-3 py-1.5 text-sm",
    icon: "p-2",
  };
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant] || ""} ${
        sizes[size] || ""
      } ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

function Input({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  className = "",
  required = false,
  ...props
}) {
  return (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors bg-gray-100 border-gray-300 ${className}`}
      {...props}
    />
  );
}

function Avatar({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-full bg-gray-200 ${className}`}
    >
      {children}
    </span>
  );
}

// Dropdown components for pure React
function DropdownMenu({ children }) {
  return <div className="relative">{children}</div>;
}

function DropdownMenuTrigger({ children }) {
  // You'd use context and refs for real accessibility, but for demo:
  return children;
}

function DropdownMenuContent({ children, align = "end", className = "" }) {
  // For demo, always show dropdown content; in real app, use state!
  return (
    <div
      className={`absolute ${align === "end" ? "right-0" : "left-0"} mt-2 rounded-md shadow-lg bg-white border border-gray-200 z-50 ${className}`}
    >
      {children}
    </div>
  );
}

function DropdownMenuItem({ children, className = "", onClick }) {
  return (
    <button
      type="button"
      className={`w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function DropdownMenuSeparator() {
  return <div className="h-px bg-gray-200 my-1" />;
}

// The DashboardHeader component
export function DashboardHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Handle click outside for closing dropdown (not implemented for brevity)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
              <PenTool className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900 hidden sm:block">
              Scribe
            </span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search stories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-100 border-gray-300"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Write</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-gray-900"
            >
              <Bell className="w-4 h-4" />
            </Button>

            {/* Dropdown */}
            <DropdownMenu>
              <span
                onClick={() => setDropdownOpen((v) => !v)}
                className="cursor-pointer"
              >
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 rounded-full p-0"
                >
                  <Avatar className="h-8 w-8">
                    <div className="w-full h-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-medium">
                      U
                    </div>
                  </Avatar>
                </Button>
              </span>
              {dropdownOpen && (
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem className="flex items-center">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex items-center text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              )}
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}