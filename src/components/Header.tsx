import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  return (
    <header className={cn('sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60', className)}>
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">PalX</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium hover:text-{brand_color} transition-colors">首页</Link>
          <Link to="/product" className="text-sm font-medium hover:text-{brand_color} transition-colors">产品</Link>
          <Link to="/online" className="text-sm font-medium hover:text-{brand_color} transition-colors">PalX Online</Link>
          <Link to="/studio" className="text-sm font-medium hover:text-{brand_color} transition-colors">PalX Studio</Link>
          <Link to="/dreamroom" className="text-sm font-medium hover:text-{brand_color} transition-colors">DreamRoom</Link>
          <Link to="/botlab" className="text-sm font-medium hover:text-{brand_color} transition-colors">BotLab</Link>
          <Link to="/architecture" className="text-sm font-medium hover:text-{brand_color} transition-colors">架构</Link>
          <Link to="/pricing" className="text-sm font-medium hover:text-{brand_color} transition-colors">价格</Link>
          <Link to="/aibot" className="text-sm font-medium hover:text-{brand_color} transition-colors">智能助手</Link>
        </nav>
        
        <div className="flex items-center gap-4">
          <Link 
            to="/signup" 
            className="hidden md:inline-flex items-center justify-center rounded-md bg-{brand_color} px-4 py-2 text-sm font-medium text-black shadow-sm hover:bg-{brand_color}/90 focus:outline-none focus:ring-2 focus:ring-{brand_color} focus:ring-offset-2 transition-colors"
          >
            立即体验 / Start free
          </Link>
          <Link 
            to="/booking" 
            className="hidden md:inline-flex items-center justify-center rounded-md border border-{brand_color} px-4 py-2 text-sm font-medium text-{brand_color} shadow-sm hover:bg-{brand_color}/5 focus:outline-none focus:ring-2 focus:ring-{brand_color} focus:ring-offset-2 transition-colors"
          >
            预约到店 / Book a session
          </Link>
          <button className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </header>
  );
}