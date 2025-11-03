import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';

// Product page data
const features = [
  {
    title_cn: "可编辑",
    title_en: "Editable",
    description_cn: "AI生成的设计不是终点，而是起点。我们提供强大的编辑工具，让你可以精确调整每一个细节，打造完全符合你想象的作品。",
    description_en: "AI-generated designs are not the end, but the beginning. We provide powerful editing tools that allow you to precisely adjust every detail to create works that perfectly match your imagination."
  },
  {
    title_cn: "可解释",
    title_en: "Explainable",
    description_cn: "了解AI为什么做出特定设计决策。我们的可解释性功能会展示设计思路和依据，帮助你学习设计原理，提升创作能力。",
    description_en: "Understand why AI makes specific design decisions. Our explainable features show design thinking and basis, helping you learn design principles and improve creative abilities."
  },
  {
    title_cn: "可协作",
    title_en: "Collaborative",
    description_cn: "邀请朋友、家人或同事共同编辑设计，实时看到彼此的修改。支持评论和建议功能，让创意在交流中不断完善。",
    description_en: "Invite friends, family, or colleagues to edit designs together and see each other's modifications in real time. Supports comment and suggestion functions to continuously improve creativity through communication."
  }
];

const workflowSteps = [
  {
    step: "01",
    title_cn: "需求描述",
    title_en: "Requirement description",
    description_cn: "通过文字、图片或语音描述你的需求，AI会快速理解并生成初步方案",
    description_en: "Describe your needs through text, images, or voice, and AI will quickly understand and generate preliminary solutions"
  },
  {
    step: "02",
    title_cn: "AI设计",
    title_en: "AI design",
    description_cn: "我们的Reason Engine会分析需求，结合设计知识生成多个方案供你选择",
    description_en: "Our Reason Engine analyzes requirements and combines design knowledge to generate multiple solutions for you to choose from"
  },
  {
    step: "03",
    title_cn: "编辑优化",
    title_en: "Edit and optimize",
    description_cn: "使用直观的编辑器调整细节，添加个人风格，确保设计符合预期",
    description_en: "Use an intuitive editor to adjust details and add personal style to ensure the design meets expectations"
  },
  {
    step: "04",
    title_cn: "打印实现",
    title_en: "Print implementation",
    description_cn: "一键发送到3D打印机，选择材料和尺寸，将数字设计变为实体作品",
    description_en: "One-click send to 3D printer, select materials and sizes, turn digital designs into physical works"
  }
];

const integrations = [
  { name: "拓竹", logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=3D%20printer%20logo%2C%20simple%20design&sign=2f1e84879d431937a0385261e6e241da" },
  { name: "AutoCAD", logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=CAD%20software%20logo%2C%20vector%20style&sign=d36e0e9773c8c85f72457ad3a7a59640" },
  { name: "SketchUp", logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=3D%20modeling%20software%20logo%2C%20minimalist%20design&sign=fe62ae5817c8c53ebf80c0297d5e12fd" },
  { name: "Blender", logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=3D%20animation%20software%20logo%2C%20modern%20style&sign=74cd63a64a88664705d431136df1d36a" },{ name: "Thingiverse", logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=3D%20model%20sharing%20platform%20logo&sign=04860711fad9f1913bbd87e656b9cb26" },
  { name: "Tinkercad", logoUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Online%203D%20design%20tool%20logo&sign=72d6a71bdd066c211ed0e302a2fcfdd0" }
];

export default function Product() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="block">PalX 产品特性</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">PalX Product Features</span>
            </h1>
            <p className="text-xl text-secondary mb-8">
              <span className="block">可编辑、可解释、可协作 — 重新定义AI设计体验</span>
              <span className="block mt-2 text-sm text-tertiary">Editable, explainable, collaborative — redefining the AI design experience</span>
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
      
      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-brand-color-transparent rounded-full flex items-center justify-center mb-6">
                  <i class={`fa-solid fa-${["pencil", "question-circle", "users"][index]} text-2xl text-brand-color`}></i>
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title_cn} / {feature.title_en}</h3>
                <p className="text-secondary">{feature.description_cn}</p>
                <p className="text-sm text-tertiary mt-4">{feature.description_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Workflow Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">四步工作流</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Four-step workflow</span>
            </h2>
            <p className="text-secondary">简单直观的流程，让创意从想法到实现变得轻松</p>
            <p className="text-sm text-tertiary mt-1">A simple and intuitive process that makes creativity easy from idea to implementation</p>
          </div>
          
          <div className="relative">
            {/* Vertical line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2"></div>
            
            <div className="space-y-16 md:space-y-0">
              {workflowSteps.map((step, index) => (
                <div key={index} className={`md:flex items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className={`md:w-1/2 md:pr-12 md:text-right ${index % 2 === 0 ? 'md:pl-12 md:text-left' : ''}`}>
                    <h3 className="text-2xl font-bold mb-2">{step.title_cn}</h3>
                    <p className="text-sm text-tertiary mb-3">{step.title_en}</p>
                    <p className="text-secondary">{step.description_cn}</p>
                    <p className="text-sm text-tertiary mt-2">{step.description_en}</p>
                  </div>
                  
                  {/* Step number circle */}
                  <div className="hidden md:block absolute left-1/2 w-12 h-12 rounded-full bg-brand-color text-black flex items-center justify-center font-bold transform -translate-x-1/2">
                    {step.step}
                  </div>
                  
                  {/* Step number for mobile */}
                  <div className="md:hidden flex justify-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-brand-color text-black flex items-center justify-center font-bold">
                      {step.step}
                    </div>
                  </div>
                  
                  {/* Image container */}
                  <div className={`md:w-1/2 md:pl-12 ${index % 2 === 0 ? 'md:pr-12' : ''} mb-8 md:mb-0`}>
                    <div className="rounded-xl overflow-hidden shadow-md">
                      <img 
                        src={`https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=${encodeURIComponent([
                          "User interface for describing design ideas, modern app design",
                          "AI design generation process visualization, creative software interface",
                          "3D model editing software interface, design tools, workspace",
                          "3D printer in action, printing process, modern technology"
                        ][index])}`} 
                        alt={step.title_en} 
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Integration Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">集成能力</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Integration capabilities</span>
            </h2>
            <p className="text-secondary">与主流设计软件和3D打印服务无缝对接</p>
            <p className="text-sm text-tertiary mt-1">Seamless integration with mainstream design software and 3D printing services</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
            {integrations.map((integration, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <img 
                    src={integration.logoUrl} 
                    alt={integration.name} 
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <p className="text-center text-secondary">{integration.name}</p>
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
              <span className="block">准备好体验下一代设计工具了吗？</span>
              <span className="block text-sm md:text-base font-normal mt-1 opacity-90">Ready to experience the next generation of design tools?</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">
              <span className="block">无需专业技能，每个人都能创造出令人惊叹的作品</span>
              <span className="block text-sm mt-2 opacity-80">No professional skills required, everyone can create amazing works</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/online">
                <CTAButton type="online" fullWidth={false} asChild={true} />
              </Link>
              <Link to="/pricing">
                <CTAButton type="studio" fullWidth={false} asChild={true} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}