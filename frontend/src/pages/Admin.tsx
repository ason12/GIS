import { useState } from 'react';
import { 
  Settings, 
  Users, 
  FileText, 
  Upload, 
  LogOut, 
  Book, 
  MessageSquare,
  Download,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { useAuthStore } from '@/store/auth';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// Mock student data
const MOCK_STUDENTS = [
  { id: '1', name: 'Alice Johnson', email: 'alice@student.edu', lastActive: '2 hours ago', messagesCount: 23 },
  { id: '2', name: 'Bob Smith', email: 'bob@student.edu', lastActive: '1 day ago', messagesCount: 15 },
  { id: '3', name: 'Carol Davis', email: 'carol@student.edu', lastActive: '3 hours ago', messagesCount: 31 },
  { id: '4', name: 'David Wilson', email: 'david@student.edu', lastActive: '5 hours ago', messagesCount: 8 },
];

export default function Admin() {
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  const [syllabus, setSyllabus] = useState(`# Computer Science Fundamentals

## Course Overview
Introduction to programming concepts, data structures, and algorithms.

## Learning Objectives
- Understand basic programming principles
- Master fundamental data structures
- Apply algorithmic thinking to problem-solving

## Topics Covered
1. Variables and Data Types
2. Control Structures
3. Functions and Procedures
4. Arrays and Lists
5. Object-Oriented Programming
6. Basic Algorithms and Complexity`);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleFileUpload = (type: string) => {
    toast.success(`${type} uploaded successfully!`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-xl">
              <Settings className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">GIS AI Admin</h1>
              <p className="text-sm text-muted-foreground">Platform Management</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <ThemeToggle />
            
            <div className="flex items-center gap-2 text-sm">
              <span className="hidden sm:inline">{user?.name}</span>
            </div>
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleLogout}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline ml-1">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{MOCK_STUDENTS.length}</div>
                  <p className="text-xs text-muted-foreground">Active learners</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {MOCK_STUDENTS.reduce((sum, student) => sum + student.messagesCount, 0)}
                  </div>
                  <p className="text-xs text-muted-foreground">AI interactions</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Course Materials</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">Uploaded resources</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upload Course Materials</CardTitle>
                  <CardDescription>
                    Upload notes, past papers, and other learning resources
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="notes-upload">Course Notes (PDF/TXT/MD)</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Input
                        id="notes-upload"
                        type="file"
                        accept=".pdf,.txt,.md"
                        className="flex-1"
                      />
                      <Button onClick={() => handleFileUpload('Notes')}>
                        <Upload className="h-4 w-4 mr-1" />
                        Upload
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="questions-upload">Past Year Questions</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Input
                        id="questions-upload"
                        type="file"
                        accept=".pdf,.txt,.md"
                        className="flex-1"
                      />
                      <Button onClick={() => handleFileUpload('Past Questions')}>
                        <Upload className="h-4 w-4 mr-1" />
                        Upload
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Course Syllabus</CardTitle>
                  <CardDescription>
                    Manage the course curriculum and learning objectives
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={syllabus}
                    onChange={(e) => setSyllabus(e.target.value)}
                    className="min-h-[300px] font-mono text-sm"
                    placeholder="Enter course syllabus in Markdown format..."
                  />
                  <Button onClick={() => toast.success('Syllabus updated!')}>
                    <Book className="h-4 w-4 mr-1" />
                    Update Syllabus
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Student Management</CardTitle>
                <CardDescription>
                  View and manage registered students
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {MOCK_STUDENTS.map((student) => (
                    <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">{student.messagesCount} messages</p>
                          <p className="text-xs text-muted-foreground">Last active: {student.lastActive}</p>
                        </div>
                        
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View Activity
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Usage Statistics</CardTitle>
                  <CardDescription>Platform engagement metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Daily Active Users</span>
                      <span className="font-medium">3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Average Session Time</span>
                      <span className="font-medium">12 min</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Messages per Day</span>
                      <span className="font-medium">18</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Export Data</CardTitle>
                  <CardDescription>Download platform data for analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Export Student Data
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Export Chat Logs
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Export Usage Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}