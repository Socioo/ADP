import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, LogOut, Image, FileText, Mail } from "lucide-react";
import { Tables } from "@/integrations/supabase/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Project = Tables<"projects">;
type BlogArticle = Tables<"blog_articles">;
type ContactSubmission = Tables<"contact_submissions">;

const Admin = () => {
  const { user, isAdmin, isLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadingArticles, setLoadingArticles] = useState(true);
  const [loadingSubmissions, setLoadingSubmissions] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/auth");
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    if (isAdmin) {
      fetchProjects();
      fetchArticles();
      fetchSubmissions();
    }
  }, [isAdmin]);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({ title: "Error fetching projects", description: error.message, variant: "destructive" });
    } else {
      setProjects(data || []);
    }
    setLoadingProjects(false);
  };

  const fetchArticles = async () => {
    const { data, error } = await supabase
      .from("blog_articles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({ title: "Error fetching articles", description: error.message, variant: "destructive" });
    } else {
      setArticles(data || []);
    }
    setLoadingArticles(false);
  };

  const fetchSubmissions = async () => {
    const { data, error } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast({ title: "Error fetching submissions", description: error.message, variant: "destructive" });
    } else {
      setSubmissions(data || []);
    }
    setLoadingSubmissions(false);
  };

  const handleDeleteProject = async (id: string) => {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      toast({ title: "Error deleting project", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Project deleted" });
      setProjects(projects.filter((p) => p.id !== id));
    }
  };

  const handleDeleteArticle = async (id: string) => {
    const { error } = await supabase.from("blog_articles").delete().eq("id", id);
    if (error) {
      toast({ title: "Error deleting article", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Article deleted" });
      setArticles(articles.filter((a) => a.id !== id));
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    const { error } = await supabase.from("contact_submissions").delete().eq("id", id);
    if (error) {
      toast({ title: "Error deleting submission", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Submission deleted" });
      setSubmissions(submissions.filter((s) => s.id !== id));
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  if (isLoading) {
    return (
      <Layout>
        <section className="min-h-screen pt-32 pb-24">
          <div className="container-wide text-center">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </section>
      </Layout>
    );
  }

  if (!user) return null;

  return (
    <Layout>
      <section className="min-h-screen pt-32 pb-24">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
            <div>
              <h1 className="text-display-md mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">
                {user.email}
                {isAdmin && (
                  <span className="ml-2 text-xs bg-foreground text-background px-2 py-1 rounded">Admin</span>
                )}
              </p>
            </div>
            <Button variant="outline" onClick={handleSignOut}>
              <LogOut size={18} className="mr-2" />
              Sign Out
            </Button>
          </div>

          {!isAdmin ? (
            <div className="bg-muted border border-border rounded-lg p-8 text-center">
              <p className="text-muted-foreground">
                You don't have admin privileges. Contact an administrator to request access.
              </p>
            </div>
          ) : (
            <Tabs defaultValue="projects" className="w-full">
              <TabsList className="mb-8">
                <TabsTrigger value="projects" className="gap-2">
                  <Image size={16} /> Projects
                </TabsTrigger>
                <TabsTrigger value="articles" className="gap-2">
                  <FileText size={16} /> Articles
                </TabsTrigger>
                <TabsTrigger value="submissions" className="gap-2">
                  <Mail size={16} /> Messages
                </TabsTrigger>
              </TabsList>

              <TabsContent value="projects">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-display-sm">Projects</h2>
                  <Button asChild>
                    <Link to="/admin/projects/new"><Plus size={18} className="mr-2" />Add Project</Link>
                  </Button>
                </div>
                {loadingProjects ? (
                  <p className="text-muted-foreground">Loading...</p>
                ) : projects.length === 0 ? (
                  <div className="bg-muted border border-border rounded-lg p-12 text-center">
                    <Image size={48} className="mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-medium mb-2">No projects yet</h3>
                    <Button asChild><Link to="/admin/projects/new"><Plus size={18} className="mr-2" />Add Project</Link></Button>
                  </div>
                ) : (
                  <div className="border border-border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted">
                        <tr>
                          <th className="text-left px-6 py-4 font-medium">Image</th>
                          <th className="text-left px-6 py-4 font-medium">Title</th>
                          <th className="text-left px-6 py-4 font-medium hidden md:table-cell">Type</th>
                          <th className="text-right px-6 py-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projects.map((project) => (
                          <tr key={project.id} className="border-t border-border">
                            <td className="px-6 py-4">
                              {project.image ? (
                                <img src={project.image} alt={project.title} className="w-16 h-12 object-cover rounded" />
                              ) : (
                                <div className="w-16 h-12 bg-muted rounded flex items-center justify-center"><Image size={20} className="text-muted-foreground" /></div>
                              )}
                            </td>
                            <td className="px-6 py-4 font-medium">{project.title}</td>
                            <td className="px-6 py-4 text-muted-foreground hidden md:table-cell">{project.type}</td>
                            <td className="px-6 py-4">
                              <div className="flex justify-end gap-2">
                                <Button variant="outline" size="sm" asChild><Link to={`/admin/projects/${project.id}`}><Pencil size={16} /></Link></Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild><Button variant="outline" size="sm"><Trash2 size={16} /></Button></AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete Project</AlertDialogTitle>
                                      <AlertDialogDescription>Are you sure you want to delete "{project.title}"?</AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleDeleteProject(project.id)}>Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="articles">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-display-sm">Blog Articles</h2>
                  <Button asChild>
                    <Link to="/admin/articles/new"><Plus size={18} className="mr-2" />Add Article</Link>
                  </Button>
                </div>
                {loadingArticles ? (
                  <p className="text-muted-foreground">Loading...</p>
                ) : articles.length === 0 ? (
                  <div className="bg-muted border border-border rounded-lg p-12 text-center">
                    <FileText size={48} className="mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-medium mb-2">No articles yet</h3>
                    <Button asChild><Link to="/admin/articles/new"><Plus size={18} className="mr-2" />Add Article</Link></Button>
                  </div>
                ) : (
                  <div className="border border-border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted">
                        <tr>
                          <th className="text-left px-6 py-4 font-medium">Title</th>
                          <th className="text-left px-6 py-4 font-medium hidden md:table-cell">Author</th>
                          <th className="text-left px-6 py-4 font-medium hidden md:table-cell">Status</th>
                          <th className="text-right px-6 py-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {articles.map((article) => (
                          <tr key={article.id} className="border-t border-border">
                            <td className="px-6 py-4 font-medium">{article.title}</td>
                            <td className="px-6 py-4 text-muted-foreground hidden md:table-cell">{article.author}</td>
                            <td className="px-6 py-4 hidden md:table-cell">
                              <span className={`text-xs px-2 py-1 rounded ${article.published ? 'bg-green-100 text-green-800' : 'bg-muted text-muted-foreground'}`}>
                                {article.published ? 'Published' : 'Draft'}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex justify-end gap-2">
                                <Button variant="outline" size="sm" asChild><Link to={`/admin/articles/${article.id}`}><Pencil size={16} /></Link></Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild><Button variant="outline" size="sm"><Trash2 size={16} /></Button></AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete Article</AlertDialogTitle>
                                      <AlertDialogDescription>Are you sure you want to delete "{article.title}"?</AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleDeleteArticle(article.id)}>Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="submissions">
                <h2 className="text-display-sm mb-6">Contact Submissions</h2>
                {loadingSubmissions ? (
                  <p className="text-muted-foreground">Loading...</p>
                ) : submissions.length === 0 ? (
                  <div className="bg-muted border border-border rounded-lg p-12 text-center">
                    <Mail size={48} className="mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-medium">No messages yet</h3>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {submissions.map((submission) => (
                      <div key={submission.id} className="border border-border rounded-lg p-6 bg-background">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-medium">{submission.name}</h3>
                            <a href={`mailto:${submission.email}`} className="text-muted-foreground text-sm hover:text-foreground">
                              {submission.email}
                            </a>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-muted-foreground">
                              {new Date(submission.created_at).toLocaleDateString()}
                            </span>
                            <AlertDialog>
                              <AlertDialogTrigger asChild><Button variant="outline" size="sm"><Trash2 size={16} /></Button></AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete Message</AlertDialogTitle>
                                  <AlertDialogDescription>Are you sure you want to delete this message?</AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDeleteSubmission(submission.id)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </div>
                        <p className="text-muted-foreground">{submission.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Admin;
