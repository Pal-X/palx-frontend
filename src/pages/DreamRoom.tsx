import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';

// DreamRoom experience line data
const processSteps = [
  {
    title_cn: "上传户型图",
    title_en: "Upload floor plan",
    description_cn: "上传你的房间照片或户型图，AI自动识别空间结构",
    description_en: "Upload photos of your room or floor plans, AI automatically recognizes spatial structure",
    icon: "fa-upload"
  },
  {
    title_cn: "描述需求",
    title_en: "Describe requirements",
    description_cn: "告诉我们你喜欢的风格、功能需求和预算范围",
    description_en: "Tell us your preferred style, functional requirements, and budget range",
    icon: "fa-comment"
  },
  {
    title_cn: "AI设计方案",
    title_en: "AI design proposal",
    description_cn: "AI生成多个设计方案，你可以选择并进行调整",
    description_en: "AI generates multiple design proposals, you can choose and adjust them",
    icon: "fa-magic"
  },
  {
    title_cn: "编辑优化",
    title_en: "Edit and optimize",
    description_cn: "使用我们的工具调整细节，直到满意为止",
    description_en: "Use our tools to adjust details until you are satisfied",
    icon: "fa-sliders"
  },
  {
    title_cn: "打印家具",
    title_en: "Print furniture",
    description_cn: "选择家具模型，3D打印后组装成实物",
    description_en: "Select furniture models, 3D print and assemble into physical objects",
    icon: "fa-print"
  }
];

const advantages = [
  {
    title_cn: "空间利用率提升",
    title_en: "Improved space utilization",
    description_cn: "AI根据房间尺寸和你的需求，提供最佳空间布局方案",
    description_en: "AI provides optimal spatial layout solutions based on room size and your needs"
  },
  {
    title_cn: "个性化定制",
    title_en: "Personalized customization",
    description_cn: "完全按照你的喜好和生活习惯定制专属空间",
    description_en: "Fully customize your exclusive space according to your preferences and lifestyle"
  },
  {
    title_cn: "成本可控",
    title_en: "Controllable cost",
    description_cn: "根据预算选择材料和家具，避免超支",
    description_en: "Choose materials and furniture according to budget to avoid overspending"
  },
  {
    title_cn: "所见即所得",
    title_en: "What you see is what you get",
    description_cn: "3D预览真实效果，打印后即可获得与设计一致的实物",
    description_en: "3D preview of real effects, you can get physical objects consistent with the design after printing"
  }
];

const outputSpecs = [
  {
    name_cn: "3D模型格式",
    name_en: "3D model format",
    value_cn: "STL, OBJ, GLB",
    value_en: "STL, OBJ, GLB"
  },
  {
    name_cn: "最大打印尺寸",
    name_en: "Maximum print size",
    value_cn: "300mm × 300mm × 300mm",
    value_en: "300mm × 300mm × 300mm"
  },
  {
    name_cn: "打印材料",
    name_en: "Printing materials",
    value_cn: "PLA, ABS, PETG, TPU",
    value_en: "PLA, ABS, PETG, TPU"
  },
  {
    name_cn: "打印精度",
    name_en: "Printing precision",
    value_cn: "0.1mm - 0.4mm",
    value_en: "0.1mm - 0.4mm"
  },
  {
    name_cn: "交付时间",
    name_en: "Delivery time",
    value_cn: "3-7个工作日",
    value_en: "3-7 working days"
  }
];

const cases = [
  {
    title_cn: "小户型多功能书房",
    title_en: "Small apartment multifunctional study",
    description_cn: "为12㎡的小房间设计了兼具书房、客卧和储物功能的空间",
    description_en: "Designed a space with study, guest bedroom and storage functions for a 12㎡ small room",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20small%20apartment%20study%2C%20multifunctional%20design%2C%20minimalist%20style&sign=924c9aafffb92faf649771ba8fffc15e"
  },
  {
    title_cn: "儿童房创意空间",
    title_en: "Children's room creative space",
    description_cn: "为5岁儿童设计的兼具学习、玩耍和储物功能的创意空间",
    description_en: "Creative space designed for 5-year-old children with learning, playing and storage functions",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Colorful%20children%27s%20room%2C%20creative%20design%2C%20educational%20toys&sign=d94d2abc97020c31602a4210d7cc3750"
  },
  {
    title_cn: "开放式厨房改造",
    title_en: "Open kitchen renovation",
    description_cn: "将传统厨房改造为开放式厨房，增加储物空间和操作台面",
    description_en: "Transform traditional kitchen into open kitchen, increase storage space and worktops",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20open%20kitchen%2C%20minimalist%20design%2C%20white%20cabinetry&sign=320f988f9272d804bb3c292233f484ea"
  }
];

export default function DreamRoom() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="block">DreamRoom</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">From virtual to real space design</span>
            </h1>
            <p className="text-xl text-secondary mb-8">
              <span className="block">上传户型图，AI帮你设计理想空间，打印家具模型带回家</span>
              <span className="block mt-2 text-sm text-tertiary">Upload floor plans, AI helps you design your ideal space, print furniture models to take home</span>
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
      
      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">完整流程</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Complete process</span>
            </h2>
            <p className="text-secondary">从虚拟设计到实体作品的全链路体验</p>
            <p className="text-sm text-tertiary mt-1">Full-link experience from virtual design to physical works</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-brand-color-transparent rounded-full flex items-center justify-center mb-6 mx-auto">
                  <i class={`fa-solid ${step.icon} text-2xl text-brand-color`}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title_cn}</h3>
                <p className="text-sm text-tertiary mb-4">{step.title_en}</p>
                <p className="text-secondary text-sm">{step.description_cn}</p>
                <p className="text-xs text-tertiary mt-2">{step.description_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Advantages Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">DreamRoom优势</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">DreamRoom advantages</span>
            </h2>
            <p className="text-secondary">为什么选择我们的空间设计体验</p>
            <p className="text-sm text-tertiary mt-1">Why choose our space design experience</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-color-transparent rounded-full flex items-center justify-center mb-4">
                  <i class={`fa-solid fa-${["cubes", "palette", "wallet", "eye"][index]} text-xl text-brand-color`}></i>
                </div>
                <h3 className="text-xl font-bold mb-2">{advantage.title_cn}</h3>
                <p className="text-sm text-tertiary mb-4">{advantage.title_en}</p>
                <p className="text-secondary text-sm">{advantage.description_cn}</p>
                <p className="text-xs text-tertiary mt-3">{advantage.description_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Output Specs Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">输出规格</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Output specifications</span>
            </h2>
            <p className="text-secondary">了解我们的设计和打印能力参数</p>
            <p className="text-sm text-tertiary mt-1">Learn about our design and printing capability parameters</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {outputSpecs.map((spec, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-1">{spec.name_cn}</h3>
                  <p className="text-sm text-tertiary mb-3">{spec.name_en}</p>
                  <p className="text-xl font-bold text-brand-color">{spec.value_cn}</p>
                  <p className="text-sm text-secondary">{spec.value_en}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Cases Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">成功案例</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Success cases</span>
            </h2>
            <p className="text-secondary">看看其他人如何使用DreamRoom改造空间</p>
            <p className="text-sm text-tertiary mt-1">See how others have transformed spaces using DreamRoom</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cases.map((item, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="h-56 overflow-hidden">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title_cn} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{item.title_cn}</h3>
                  <p className="text-sm text-tertiary mb-4">{item.title_en}</p>
                  <p className="text-secondary text-sm">{item.description_cn}</p>
                  <p className="text-xs text-tertiary mt-2">{item.description_en}</p>
                  <Link to={`/cases/${index + 1}`} className="inline-flex items-center mt-4 text-brand-color font-medium hover:text-brand-color-dark transition-colors">
                    {MICROCOPY.VIEW_CASES}
                    <i class="fa-solid fa-arrow-right ml-2 text-sm"></i>
                  </Link>
                </div>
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
              <span className="block">开始改造你的理想空间</span>
              <span className="block text-sm md:text-base font-normal mt-1 opacity-90">Start transforming your ideal space</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">
              <span className="block">无需专业设计技能，AI帮你实现梦中的家</span>
              <span className="block text-sm mt-2 opacity-80">No professional design skills needed, AI helps you realize your dream home</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/online">
                <CTAButton type="online" fullWidth={false} asChild={true} />
              </Link>
              <Link to="/booking">
                <CTAButton type="studio" fullWidth={false} asChild={true} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}