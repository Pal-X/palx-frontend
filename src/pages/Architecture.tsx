import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';

// Architecture page data
const coreComponents = [
  {
    name_cn: "Second Me Memory",
    name_en: "Second Me Memory",
    description_cn: "我们的核心记忆系统，记录用户的设计偏好和习惯，使AI能够记住并学习用户的独特风格",
    description_en: "Our core memory system that records users' design preferences and habits, enabling AI to remember and learn users' unique styles",
    icon: "fa-brain"
  },
  {
    name_cn: "Reason Engine",
    name_en: "Reason Engine",
    description_cn: "智能推理引擎，分析用户需求并生成符合物理规律和设计原则的解决方案",
    description_en: "Intelligent reasoning engine that analyzes user needs and generates solutions that comply with physical laws and design principles",
    icon: "fa-cogs"
  },
  {
    name_cn: "Design Agent",
    name_en: "Design Agent",
    description_cn: "设计代理系统，负责将抽象需求转化为具体设计，提供多种方案供用户选择",
    description_en: "Design agent system responsible for transforming abstract needs into specific designs and providing multiple options for users to choose from",
    icon: "fa-paint-brush"
  },
  {
    name_cn: "Explainability Module",
    name_en: "Explainability Module",
    description_cn: "可解释性模块，展示AI设计决策的依据和思路，帮助用户理解设计逻辑",
    description_en: "Explainability module that demonstrates the basis and thinking behind AI design decisions, helping users understand design logic",
    icon: "fa-question-circle"
  },
  {
    name_cn: "Collaboration Hub",
    name_en: "Collaboration Hub",
    description_cn: "协作中心，支持多用户实时编辑和评论，促进团队创意交流",
    description_en: "Collaboration hub that supports real-time multi-user editing and comments to promote team creative communication",
    icon: "fa-users"
  },
  {
    name_cn: "Print Optimization Layer",
    name_en: "Print Optimization Layer",
    description_cn: "打印优化层，自动调整设计以确保3D打印成功率和质量",
    description_en: "Print optimization layer that automatically adjusts designs to ensure 3D printing success rate and quality",
    icon: "fa-print"
  }
];

const securityCompliance = [
  {
    title_cn: "数据安全",
    title_en: "Data security",
    description_cn: "所有用户数据加密存储，采用端到端加密技术保护设计文件和个人信息",
    description_en: "All user data is encrypted for storage, using end-to-end encryption technology to protect design files and personal information"
  },
  {
    title_cn: "隐私保护",
    title_en: "Privacy protection",
    description_cn: "严格遵守数据隐私法规，未经用户许可绝不分享或使用用户的设计作品",
    description_en: "Strictly comply with data privacy regulations, never share or use users' design works without their permission"
  },
  {
    title_cn: "内容审核",
    title_en: "Content review",
    description_cn: "采用AI和人工双重审核机制，确保平台内容符合法律法规和道德规范",
    description_en: "Adopt dual review mechanism of AI and manual to ensure platform content complies with laws, regulations and ethical standards"
  },
  {
    title_cn: "知识产权保护",
    title_en: "Intellectual property protection",
    description_cn: "用户完全拥有自己的设计作品版权，我们提供水印和溯源功能保护知识产权",
    description_en: "Users fully own the copyright of their design works, and we provide watermark and traceability functions to protect intellectual property"
  }
];

export default function Architecture() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="block">PalX 架构原理</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">PalX Architecture & Principles</span>
            </h1>
            <p className="text-xl text-secondary mb-8">
              <span className="block">深入了解我们的AI设计系统如何运作</span>
              <span className="block mt-2 text-sm text-tertiary">Deep dive into how our AI design system works</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/product">
                <CTAButton type="online" fullWidth={false} asChild={true} />
              </Link>
              <Link to="/architecture-details">
                <CTAButton type="studio" fullWidth={false} asChild={true} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* System Overview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">系统总图</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">System overview</span>
            </h2>
            <p className="text-secondary">PalX系统的核心组件和数据流向</p>
            <p className="text-sm text-tertiary mt-1">Core components and data flow of the PalX system</p>
          </div>
          
          <div className="max-w-5xl mx-auto bg-gray-50 rounded-xl p-8 shadow-md">
            <div className="aspect-w-16 aspect-h-9 bg-white rounded-lg p-4 flex items-center justify-center">
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=AI%20system%20architecture%20diagram%2C%20modern%20technology%20illustration%2C%20nodes%20and%20connections&sign=316b6b62516130cb10748de3d62cda1d" 
                alt="PalX System Architecture" 
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Core Components Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">核心组件</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Core components</span>
            </h2>
            <p className="text-secondary">深入了解PalX系统的关键模块和功能</p>
            <p className="text-sm text-tertiary mt-1">Deep dive into key modules and functions of the PalX system</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreComponents.map((component, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-brand-color-transparent rounded-full flex items-center justify-center mb-6">
                  <i className={`fa-solid ${component.icon} text-2xl text-brand-color`}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{component.name_cn}</h3>
                <p className="text-sm text-tertiary mb-4">{component.name_en}</p>
                <p className="text-secondary">{component.description_cn}</p>
                <p className="text-sm text-tertiary mt-4">{component.description_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Security & Compliance Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">安全与合规</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Security & compliance</span>
            </h2>
            <p className="text-secondary">我们如何保护你的数据和知识产权</p>
            <p className="text-sm text-tertiary mt-1">How we protect your data and intellectual property</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityCompliance.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-color-transparent rounded-full flex items-center justify-center mb-4">
                  <i class={`fa-solid fa-${["shield-alt", "user-shield", "check-circle", "copyright"][index]} text-xl text-brand-color`}></i>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title_cn}</h3>
                <p className="text-sm text-tertiary mb-4">{item.title_en}</p>
                <p className="text-secondary text-sm">{item.description_cn}</p>
                <p className="text-xs text-tertiary mt-3">{item.description_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-brand-color to-brand-color-dark text-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="block">准备好体验PalX的强大功能了吗？</span>
              <span className="block text-sm md:text-base font-normal mt-1 opacity-90">Ready to experience PalX's powerful features?</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">
              <span className="block">探索AI驱动的设计革命，释放你的创造力</span>
              <span className="block text-sm mt-2 opacity-80">Explore the AI-driven design revolution and unleash your creativity</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/online">
                <CTAButton type="online" fullWidth={false} asChild={true} />
              </Link>
              <Link to="/studio">
                <CTAButton type="studio" fullWidth={false} asChild={true} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}