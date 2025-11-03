import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn('border-t bg-white py-12 md:py-16', className)}>
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight">
              PalX
            </Link>
            <p className="max-w-xs text-sm text-gray-500">
              创新设计与3D打印体验平台，让创意从数字到实体的转化变得简单。
              An innovative design and 3D printing experience platform that simplifies the transformation of ideas from digital to physical.
            </p>
          </div>
          
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">产品 / Products</h3>
            <ul className="space-y-3">
              <li><Link to="/product" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">功能介绍 / Features</Link></li>
              <li><Link to="/online" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">PalX Online</Link></li>
              <li><Link to="/studio" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">PalX Studio</Link></li>
              <li><Link to="/pricing" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">价格 / Pricing</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">体验线 / Experience</h3>
            <ul className="space-y-3">
              <li><Link to="/dreamroom" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">DreamRoom</Link></li>
              <li><Link to="/botlab" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">BotLab</Link></li>
              <li><Link to="/cases" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">案例展示 / Cases</Link></li>
              <li><Link to="/architecture" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">技术架构 / Architecture</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">公司 / Company</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">关于我们 / About</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">联系我们 / Contact</Link></li>
              <li><Link to="/faq" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">常见问题 / FAQ</Link></li>
              <li><Link to="/privacy" className="text-sm text-gray-500 hover:text-{brand_color} transition-colors">隐私政策 / Privacy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 flex flex-col items-center justify-between border-t pt-8 md:flex-row">
          <p className="text-sm text-gray-500">© 2025 PalX. All rights reserved.</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-{brand_color} transition-colors">
              <i class="fa-brands fa-weixin"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-{brand_color} transition-colors">
              <i class="fa-brands fa-weibo"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-{brand_color} transition-colors">
              <i class="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="text-gray-400 hover:text-{brand_color} transition-colors">
              <i class="fa-brands fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}