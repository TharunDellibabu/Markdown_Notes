'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Save, 
  Download, 
  Trash2, 
  Search, 
  FileText, 
  Moon, 
  Sun,
  Edit3,
  Eye,
  Copy,
  Share,
  Sparkles,
  Layers,
  Zap,
  Clock,
  Hash,
  Type,
  Code
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function MarkdownNotesApp() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('editor');
  const [isLoading, setIsLoading] = useState(false);
  const [showSavedIndicator, setShowSavedIndicator] = useState(false);

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('markdown-notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
    
    // Check for dark mode preference
    const darkModePreference = localStorage.getItem('dark-mode');
    if (darkModePreference) {
      setIsDarkMode(JSON.parse(darkModePreference));
    }
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem('markdown-notes', JSON.stringify(notes));
    }
  }, [notes]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('dark-mode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Auto-save current note with visual feedback
  useEffect(() => {
    if (currentNote && (title !== currentNote.title || content !== currentNote.content)) {
      const timer = setTimeout(() => {
        saveNote();
        setShowSavedIndicator(true);
        setTimeout(() => setShowSavedIndicator(false), 2000);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [title, content]);

  const createNewNote = () => {
    setIsLoading(true);
    setTimeout(() => {
      const newNote: Note = {
        id: Date.now().toString(),
        title: 'Untitled Note',
        content: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setNotes([newNote, ...notes]);
      setCurrentNote(newNote);
      setTitle(newNote.title);
      setContent(newNote.content);
      setActiveTab('editor');
      setIsLoading(false);
    }, 300);
  };

  const saveNote = () => {
    if (!currentNote) return;
    
    const updatedNote = {
      ...currentNote,
      title: title || 'Untitled Note',
      content,
      updatedAt: new Date().toISOString()
    };
    
    setNotes(notes.map(note => 
      note.id === currentNote.id ? updatedNote : note
    ));
    setCurrentNote(updatedNote);
  };

  const deleteNote = (noteId: string) => {
    setNotes(notes.filter(note => note.id !== noteId));
    if (currentNote?.id === noteId) {
      setCurrentNote(null);
      setTitle('');
      setContent('');
    }
  };

  const loadNote = (note: Note) => {
    setCurrentNote(note);
    setTitle(note.title);
    setContent(note.content);
    setActiveTab('editor');
  };

  const exportNote = (note: Note) => {
    const blob = new Blob([note.content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportAllNotes = () => {
    notes.forEach(note => exportNote(note));
  };

  const duplicateNote = (note: Note) => {
    const duplicatedNote: Note = {
      ...note,
      id: Date.now().toString(),
      title: `${note.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setNotes([duplicatedNote, ...notes]);
  };

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const wordCount = content.split(/\s+/).filter(word => word.length > 0).length;
  const charCount = content.length;

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <div className="bg-background text-foreground min-h-screen relative overflow-hidden">
        {/* Animated background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent/20 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        {/* Enhanced Header with glassmorphism */}
        <header className="relative z-10 glass-effect border-b/20">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-lg blur-lg opacity-50 animate-pulse"></div>
                  <div className="relative bg-gradient-to-r from-primary to-accent p-2 rounded-lg">
                    <FileText className="h-6 w-6 text-primary-foreground" />
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    ✨ Markdown Notes
                  </h1>
                  <div className="flex items-center space-x-2 text-sm text-foreground/80">
                    <Sparkles className="h-3 w-3" />
                    <span>Elegant Note-Taking Experience</span>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30">
                  {notes.length} {notes.length === 1 ? 'note' : 'notes'}
                </Badge>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="btn-enhanced glass-effect border-border/50"
                >
                  {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={createNewNote}
                  disabled={isLoading}
                  className="btn-enhanced glass-effect border-border/50"
                >
                  {isLoading ? (
                    <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full"></div>
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline ml-2">New Note</span>
                </Button>
                
                {notes.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={exportAllNotes}
                    className="btn-enhanced glass-effect border-border/50"
                  >
                    <Download className="h-4 w-4" />
                    <span className="hidden sm:inline ml-2">Export All</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Enhanced Sidebar - Notes List */}
            <div className="lg:col-span-1">
              <Card className="h-[calc(100vh-180px)] glass-effect border-border/50 card-enhanced">
                <CardHeader className="pb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search notes..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 glass-effect border-border/50 bg-background/50"
                    />
                  </div>
                </CardHeader>
                
                <CardContent className="p-0">
                  <ScrollArea className="h-[calc(100vh-260px)]">
                    <div className="p-4 space-y-3">
                      {filteredNotes.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground">
                          <div className="relative mx-auto w-16 h-16 mb-4">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-lg opacity-30 animate-pulse"></div>
                            <div className="relative bg-gradient-to-r from-primary to-accent p-4 rounded-full">
                              <FileText className="h-8 w-8 text-primary-foreground" />
                            </div>
                          </div>
                          <p className="text-sm font-medium mb-2 text-foreground">
                            {searchTerm ? 'No notes found' : 'No notes yet'}
                          </p>
                          <p className="text-xs mb-4 text-foreground/80">
                            {searchTerm ? 'Try a different search term' : 'Create your first note to get started'}
                          </p>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={createNewNote}
                            disabled={isLoading}
                            className="btn-enhanced glass-effect border-border/50"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Create your first note
                          </Button>
                        </div>
                      ) : (
                        filteredNotes.map((note, index) => (
                          <div
                            key={note.id}
                            className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 card-enhanced ${
                              currentNote?.id === note.id
                                ? 'bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30 shadow-lg'
                                : 'glass-effect border-border/30 hover:border-primary/50'
                            }`}
                            style={{ animationDelay: `${index * 50}ms` }}
                            onClick={() => loadNote(note)}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-sm mb-1 truncate flex items-center text-foreground">
                                  <Hash className="h-3 w-3 mr-1 text-primary" />
                                  {note.title}
                                </h3>
                                <p className="text-xs text-foreground/80 mb-2 line-clamp-2">
                                  {note.content.substring(0, 80)}...
                                </p>
                                <div className="flex items-center text-xs text-foreground/60">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {new Date(note.updatedAt).toLocaleDateString()}
                                </div>
                              </div>
                              
                              <div className="flex space-x-1 ml-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 hover:bg-primary/20"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    duplicateNote(note);
                                  }}
                                >
                                  <Copy className="h-3 w-3" />
                                </Button>
                                
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 hover:bg-primary/20"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    exportNote(note);
                                  }}
                                >
                                  <Download className="h-3 w-3" />
                                </Button>
                                
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 hover:bg-destructive/20 text-destructive"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteNote(note.id);
                                  }}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Main Content */}
            <div className="lg:col-span-3">
              {currentNote ? (
                <Card className="h-[calc(100vh-180px)] glass-effect border-border/50 card-enhanced">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <Input
                          placeholder="Note title..."
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="text-xl font-semibold border-none shadow-none focus-visible:ring-0 px-0 bg-transparent"
                        />
                        {showSavedIndicator && (
                          <div className="flex items-center text-xs text-green-600 dark:text-green-400 mt-1">
                            <Zap className="h-3 w-3 mr-1" />
                            Saved automatically
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Type className="h-4 w-4" />
                          <Badge variant="outline" className="glass-effect border-border/50">
                            {wordCount} words
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Code className="h-4 w-4" />
                          <Badge variant="outline" className="glass-effect border-border/50">
                            {charCount} chars
                          </Badge>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={saveNote}
                          className="btn-enhanced glass-effect border-border/50"
                        >
                          <Save className="h-4 w-4" />
                          <span className="hidden sm:inline ml-2">Save</span>
                        </Button>
                      </div>
                    </div>
                    
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                      <TabsList className="grid w-full grid-cols-2 glass-effect border-border/50">
                        <TabsTrigger value="editor" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-accent/20">
                          <Edit3 className="h-4 w-4" />
                          <span>Editor</span>
                        </TabsTrigger>
                        <TabsTrigger value="preview" className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-accent/20">
                          <Eye className="h-4 w-4" />
                          <span>Preview</span>
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </CardHeader>
                  
                  <CardContent className="p-0">
                    <Tabs value={activeTab} className="h-[calc(100vh-320px)]">
                      <TabsContent value="editor" className="h-full m-0">
                        <div className="relative h-full">
                          <Textarea
                            placeholder="Start writing in Markdown... 

# Welcome to Markdown Notes

## Features
- **Live preview** as you type
- **Auto-save** functionality
- **Export** to .md files
- **Dark mode** support

## Code blocks
```javascript
const hello = 'world';
console.log(hello);
```

## Lists and formatting
- Bullet points
- Numbered lists
- *Italic* and **bold** text

> Blockquotes for emphasis

[Links and more](https://example.com)"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="h-full border-none resize-none focus-visible:ring-0 p-6 font-mono text-sm glass-effect bg-background/50"
                          />
                          <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">
                            Markdown enabled
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="preview" className="h-full m-0">
                        <ScrollArea className="h-full p-6">
                          <div className="prose prose-gray dark:prose-invert max-w-none">
                            <ReactMarkdown
                              components={{
                                code({ node, inline, className, children, ...props }) {
                                  const match = /language-(\w+)/.exec(className || '');
                                  return !inline && match ? (
                                    <SyntaxHighlighter
                                      style={oneDark}
                                      language={match[1]}
                                      PreTag="div"
                                      {...props}
                                    >
                                      {String(children).replace(/\n$/, '')}
                                    </SyntaxHighlighter>
                                  ) : (
                                    <code className={className} {...props}>
                                      {children}
                                    </code>
                                  );
                                }
                              }}
                            >
                              {content || '# Start writing to see the preview...'}
                            </ReactMarkdown>
                          </div>
                        </ScrollArea>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              ) : (
                <Card className="h-[calc(100vh-180px)] glass-effect border-border/50 card-enhanced">
                  <CardContent className="flex items-center justify-center h-full">
                    <div className="text-center max-w-md">
                      <div className="relative mx-auto w-24 h-24 mb-6">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-xl opacity-40 animate-pulse"></div>
                        <div className="relative bg-gradient-to-r from-primary to-accent p-6 rounded-full">
                          <FileText className="h-12 w-12 text-primary-foreground" />
                        </div>
                      </div>
                      <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        Welcome to Markdown Notes
                      </h2>
                      <p className="text-foreground/80 mb-8 leading-relaxed">
                        Create beautiful notes with Markdown syntax. Features live preview, auto-save, and export functionality.
                      </p>
                      <Button onClick={createNewNote} disabled={isLoading} className="btn-enhanced bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
                        {isLoading ? (
                          <div className="animate-spin h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full mr-2"></div>
                        ) : (
                          <Plus className="h-4 w-4 mr-2" />
                        )}
                        Create your first note
                      </Button>
                      
                      <div className="mt-12 text-left">
                        <h3 className="font-semibold mb-4 flex items-center">
                          <Layers className="h-4 w-4 mr-2 text-primary" />
                          Quick Markdown Guide
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                          <div className="p-3 rounded-lg glass-effect border-border/30">
                            <code className="bg-muted px-2 py-1 rounded text-xs"># Heading</code>
                            <p className="text-xs text-foreground/80 mt-1">Large headings</p>
                          </div>
                          <div className="p-3 rounded-lg glass-effect border-border/30">
                            <code className="bg-muted px-2 py-1 rounded text-xs">*italic*</code>
                            <p className="text-xs text-foreground/80 mt-1">Italic text</p>
                          </div>
                          <div className="p-3 rounded-lg glass-effect border-border/30">
                            <code className="bg-muted px-2 py-1 rounded text-xs">**bold**</code>
                            <p className="text-xs text-foreground/80 mt-1">Bold text</p>
                          </div>
                          <div className="p-3 rounded-lg glass-effect border-border/30">
                            <code className="bg-muted px-2 py-1 rounded text-xs">- Item</code>
                            <p className="text-xs text-foreground/80 mt-1">Bullet points</p>
                          </div>
                          <div className="p-3 rounded-lg glass-effect border-border/30">
                            <code className="bg-muted px-2 py-1 rounded text-xs">`code`</code>
                            <p className="text-xs text-foreground/80 mt-1">Inline code</p>
                          </div>
                          <div className="p-3 rounded-lg glass-effect border-border/30">
                            <code className="bg-muted px-2 py-1 rounded text-xs">```block```</code>
                            <p className="text-xs text-foreground/80 mt-1">Code blocks</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}