import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';

// Home page data
const howItWorksSteps = [
  {
    title_cn: "描述你的想法",
    title_en: "Describe your idea",
    description_cn: "通过文字、图片或语音，告诉我们你想要创造什么",
    description_en: "Tell us what you want to create through text, images, or voice",
    icon: "fa-lightbulb"
  },
  {
    title_cn: "AI 辅助设计",
    title_en: "AI-assisted design",
    description_cn: "我们的智能设计助手会将你的想法转化为可编辑的设计方案",
    description_en: "Our intelligent design assistant transforms your idea into an editable design",
    icon: "fa-magic"
  },
  {
    title_cn: "自定义与优化",
    title_en: "Customize and optimize",
    description_cn: "使用我们的在线编辑器调整细节，确保设计符合你的期望",
    description_en: "Use our online editor to adjust details and ensure the design meets your expectations",
    icon: "fa-sliders"
  },
  {
    title_cn: "打印与组装",
    title_en: "Print and assemble",
    description_cn: "选择在线打印配送或到店体验，将数字设计变为实体作品",
    description_en: "Choose online printing delivery or in-store experience to turn digital designs into physical works"
  }
];

const experienceLines = [
  {
    title: "DreamRoom",
    subtitle_cn: "从虚拟到现实的空间设计",
    subtitle_en: "From virtual to real space design",
    description_cn: "上传户型图，AI帮你设计理想空间，打印家具模型带回家",
    description_en: "Upload floor plans, AI helps you design your ideal space, print furniture models to take home",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20living%20room%20design%2C%203D%20rendering%2C%20minimalist%20style%2C%20bright%20lighting&sign=fe98cc3c65f83a25faee7b51116b5738"
  },
  {
    title: "BotLab",
    subtitle_cn: "模块化机器人创造工坊",
    subtitle_en: "Modular robot creation workshop",
    description_cn: "设计、打印、组装属于你的智能机器人，学习编程与机械原理",
    description_en: "Design, print, and assemble your own intelligent robot, learn programming and mechanical principles",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modular%20robot%20kit%2C%20colorful%20components%2C%20assembled%20robot%20on%20white%20background&sign=7176f9a4a0ae89a328ae73e3b11cbe96"
  }
];

const results = [
  {
    name_cn: "李明",
    name_en: "Li Ming",
    location_cn: "北京",
    location_en: "Beijing",
    result_cn: "为女儿设计并打印了一套定制童话城堡积木",
    result_en: "Designed and printed a set of custom fairy tale castle building blocks for his daughter",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Colorful%20castle%20building%20blocks%2C%203D%20printed%2C%20children%20playing&sign=300bb841fa027c2aea6909c285e02efe"
  },
  {
    name_cn: "张华",
    name_en: "Zhang Hua",
    location_cn: "上海",
    location_en: "Shanghai",
    result_cn: "设计了自己的办公空间，并打印了定制收纳解决方案",
    result_en: "Designed his own office space and printed custom storage solutions",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Office%20desk%20with%203D%20printed%20organizers%2C%20minimalist%20design&sign=164d245eaf64652503d12897f0ffb209"
  },
  {
    name_cn: "王芳",
    name_en: "Wang Fang",
    location_cn: "广州",
    location_en: "Guangzhou",
    result_cn: "和儿子一起设计并组装了一台小型服务机器人",
    result_en: "Designed and assembled a small service robot with her son",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Mother%20and%20son%20assembling%20small%20robot%2C%20happy%20expression&sign=858986e49124647721356b94e00f40a5"
  },
  {
    name_cn: "刘伟",
    name_en: "Liu Wei",
    location_cn: "深圳",
    location_en: "Shenzhen",
    result_cn: "为自己的咖啡店设计并打印了一系列定制杯架和装饰品",
    result_en: "Designed and printed a series of custom cup holders and decorations for his coffee shop",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Coffee%20shop%20counter%20with%203D%20printed%20cup%20holders%20and%20decorations&sign=f2389c7431a32b39322b815f1aeafd01"
  }
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-white to-gray-50 py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 w-80 h-80 bg-brand-color/5 rounded-full blur-3xl"></div>
          <div className="absolute -left-40 bottom-10 w-80 h-80 bg-brand-color/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-text-primary to-text-secondary">
              PalX: 将创意转化为现实的<span className="text-brand-color">AI设计平台</span>
            </h1>
            <p className="text-xl md:text-2xl text-secondary mb-8">
              <span className="block">无需专业技能，只需描述想法，AI帮你完成设计到打印的全过程</span>
              <span className="block mt-2 text-sm md:text-base text-tertiary">No professional skills needed, just describe your idea, AI helps you complete the entire process from design to printing</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/online">
                <CTAButton type="online" fullWidth={false} asChild={true} />
              </Link>
              <Link to="/studio">
                <CTAButton type="studio" fullWidth={false} asChild={true} />
              </Link>
            </div>
            
            <div className="mt-12 relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%203D%20design%20software%20interface%2C%20AI%20assisted%20design%20tool%2C%20clean%20UI%2C%20bright%20colors&sign=398ddf1f3e4c160c050365b59ed556e5" 
                alt="PalX平台界面展示" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex items-end">
                <div className="p-6 text-black">
                  <p className="text-lg font-medium">AI驱动的设计革命，让创造变得简单</p>
                  <p className="text-sm opacity-90">AI-powered design revolution that makes creation simple</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">如何运作</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">How it works</span>
            </h2>
            <p className="text-secondary">四步简单流程，让你的创意从想法变为现实作品</p>
            <p className="text-sm text-tertiary mt-1">A simple four-step process to turn your ideas into real works</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorksSteps.map((step, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-14 h-14 bg-brand-color-transparent rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-color group-hover:text-black transition-colors">
                  <i class={`fa-solid fa-${step.icon} text-2xl text-brand-color group-hover:text-black transition-colors`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title_cn}</h3>
                <h4 className="text-sm text-tertiary mb-3">{step.title_en}</h4>
                <p className="text-secondary">{step.description_cn}</p>
                <p className="text-sm text-tertiary mt-2">{step.description_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Experience Lines Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">两条体验线</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Experience lines</span>
            </h2>
            <p className="text-secondary">根据你的需求选择最适合的创意体验方式</p>
            <p className="text-sm text-tertiary mt-1">Choose the creative experience that best suits your needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experienceLines.map((line, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-60 overflow-hidden">
                  <img 
                    src={line.imageUrl} 
                    alt={line.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-1">{line.title}</h3>
                  <p className="text-brand-color mb-3">{line.subtitle_cn} / {line.subtitle_en}</p>
                  <p className="text-secondary mb-6">{line.description_cn}</p>
                  <p className="text-sm text-tertiary mb-6">{line.description_en}</p>
                  <Link to={index === 0 ? "/dreamroom" : "/botlab"} className="inline-flex items-center text-brand-color font-medium hover:text-brand-color-dark transition-colors">
                    {MICROCOPY.LEARN_MORE}
                    <i class="fa-solid fa-arrow-right ml-2 text-sm"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Results Wall Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">真实用户成果</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Real user results</span>
            </h2>
            <p className="text-secondary">看看其他人用PalX创造了什么</p>
            <p className="text-sm text-tertiary mt-1">See what others have created with PalX</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((result, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-4 mx-auto">
                  <img 
                    src={result.imageUrl} 
                    alt={result.name_cn} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-center font-semibold mb-1">{result.name_cn} / {result.name_en}</h3>
                <p className="text-center text-sm text-tertiary mb-3">{result.location_cn} / {result.location_en}</p>
                <p className="text-center text-secondary text-sm">{result.result_cn}</p>
                <p className="text-center text-xs text-tertiary mt-2">{result.result_en}</p>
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
              <span className="block">准备好开始你的创作之旅了吗？</span>
              <span className="block text-sm md:text-base font-normal mt-1 opacity-90">Ready to start your creative journey?</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">
              <span className="block">选择适合你的方式，让创意不再停留在想象中</span>
              <span className="block text-sm mt-2 opacity-80">Choose the method that suits you and let creativity no longer stay in imagination</span>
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