import { PipelineToolbar } from './toolbar';
import { PipelineUIWithSubmit } from './ui';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gradient">Pipeline Builder</h1>
          <p className="text-sm text-slate-600 mt-1">Create and manage your data processing workflows</p>
        </div>
      </header>
      
      <main className="flex flex-col lg:flex-row h-[calc(100vh-80px)]">
        <aside className="w-full lg:w-80 lg:min-w-[320px] border-r border-slate-200 bg-white/40 backdrop-blur-sm">
          <PipelineToolbar />
        </aside>
        
        <section className="flex-1 flex flex-col">
          <PipelineUIWithSubmit />
        </section>
      </main>
    </div>
  );
}

export default App;
