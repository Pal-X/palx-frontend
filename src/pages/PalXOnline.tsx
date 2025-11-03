import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';

// PalX Online page data
const targetUsers = [
  {
    title_cn: "创意爱好者",
    title_en: "Creative enthusiasts",
    description_cn: "喜欢动手制作，但缺乏专业设计技能的人群",
    description_en: "People who like to make things by hand but lack professional design skills"
  },
  {
    title_cn: "教育工作者",
    title_en: "Educators",
    description_cn: "需要为课堂活动准备教学模型和教具的老师",
    description_en: "Teachers who need to prepare teaching models and aids for classroom activities"
  },
  {
    title_cn: "小企业主",
    title_en: "Small business owners",
    description_cn: "需要定制品牌展示道具、产品原型或小型生产的创业者",
    description_en: "Entrepreneurs who need customized brand display props, product prototypes, or small-scale production"
  },
  {
    title_cn: "学生群体",
    title_en: "Students",
    description_cn: "完成课程作业、科技项目和创意比赛的大中小学生",
    description_en: "Students from primary, secondary, and tertiary institutions completing coursework, technology projects, and creative competitions"
  }
];

const inputMethods = [
  {
    name_cn: "文字描述",
    name_en: "Text description",
    example_cn: "一个带有抽屉的木质手机支架，简约风格，适合桌面使用",
    example_en: "A wooden phone stand with a drawer, minimalist style, suitable for desktop use",
    icon: "fa-font"
  },
  {
    name_cn: "参考图片",
    name_en: "Reference image",
    example_cn: "上传图片，AI分析并生成相似风格或改进版本的设计",
    example_en: "Upload images, AI analyzes and generates designs in similar styles or improved versions",
    icon: "fa-image"
  },
  {
    name_cn: "手绘草图",
    name_en: "Hand-drawn sketch",
    example_cn: "拍摄你的手绘草图，AI将其转化为精确的3D模型",
    example_en: "Take a photo of your hand-drawn sketch, AI converts it into a precise 3D model",
    icon: "fa-pencil"
  },
  {
    name_cn: "语音输入",
    name_en: "Voice input",
    example_cn: "用自然语言描述你的想法，AI自动记录并生成设计",
    example_en: "Describe your idea in natural language, AI automatically records and generates designs",
    icon: "fa-microphone"
  }
];

const editorFeatures = [
  {
    category_cn: "2D编辑器",
    category_en: "2D Editor",
    features: [
      "矢量图形绘制与编辑",
      "精确尺寸标注与约束",
      "图层管理与样式系统",
      "模板库与素材中心",
      "导出多种图片格式"
    ]
  },
  {
    category_cn: "3D编辑器",
    category_en: "3D Editor",
    features: [
      "直观的模型操作界面",
      "参数化设计与智能缩放",
      "网格修复与优化工具",
      "材质与纹理编辑",
      "实时渲染与预览"
    ]
  }
];

export default function PalXOnline() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="block">PalX Online</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">For everyone, anywhere</span>
            </h1>
            <p className="text-xl text-secondary mb-8">
              <span className="block">无需安装软件，直接在浏览器中释放创意</span>
              <span className="block mt-2 text-sm text-tertiary">No software installation required, unleash creativity directly in your browser</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <CTAButton type="online" fullWidth={false} asChild={true} />
              </Link>
              <Link to="/tutorials">
                <CTAButton type="studio" fullWidth={false} asChild={true} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Target Users Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">适用人群与场景</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Target users and scenarios</span>
            </h2>
            <p className="text-secondary">无论你是谁，在哪里，都能找到适合自己的创意方式</p>
            <p className="text-sm text-tertiary mt-1">No matter who you are or where you are, you can find a creative way that suits you</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {targetUsers.map((user, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-color-transparent rounded-full flex items-center justify-center mb-4">
                  <i class={`fa-solid fa-${["users", "chalkboard-teacher", "briefcase", "graduation-cap"][index]} text-xl text-brand-color`}></i>
                </div>
                <h3 className="text-xl font-bold mb-2">{user.title_cn} / {user.title_en}</h3>
                <p className="text-secondary text-sm">{user.description_cn}</p>
                <p className="text-xs text-tertiary mt-3">{user.description_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Input Methods Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">多种输入方式</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Multiple input methods</span>
            </h2>
            <p className="text-secondary">用你最自然的方式表达创意，AI都能理解</p>
            <p className="text-sm text-tertiary mt-1">Express creativity in your most natural way, AI can understand</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {inputMethods.map((method, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-brand-color-transparent rounded-full flex items-center justify-center mb-5">
                  <i class={`fa-solid ${method.icon} text-2xl text-brand-color`}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{method.name_cn} / {method.name_en}</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-secondary text-sm italic">{method.example_cn}</p>
                  <p className="text-xs text-tertiary mt-2 italic">{method.example_en}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Editor Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">强大的编辑能力</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Powerful editing capabilities</span>
            </h2>
            <p className="text-secondary">专业级编辑工具，简单直观的操作体验</p>
            <p className="text-sm text-tertiary mt-1">Professional-grade editing tools with a simple and intuitive operating experience</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {editorFeatures.map((category, index) => (
              <div key={index}>
                <h3 className="text-2xl font-bold mb-6">{category.category_cn} / {category.category_en}</h3>
                <ul className="space-y-4">
                  {category.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <i class="fa-solid fa-check text-brand-color mt-1 mr-3"></i>
                      <span className="text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-8 rounded-xl overflow-hidden shadow-md">
                  <img 
                    src={`https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=${encodeURIComponent([
                      "2D design software interface, vector graphics editor, clean UI",
                      "3D modeling software interface, modern design, toolbars and panels"
                    ][index])}`} 
                    alt={category.category_en} 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Tuozhu Printing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
            <div className="md:flex">
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-4">
                  <span className="block">一键发送到拓竹打印</span>
                  <span className="block text-sm text-tertiary font-normal mt-1">One-click send to Tuozhu printing</span>
                </h2>
                <p className="text-secondary mb-6">
                  我们与拓竹3D打印机深度集成，设计完成后直接发送到你的拓竹打印机，无需复杂设置和文件转换。
                </p>
                <p className="text-sm text-tertiary mb-8">
                  We are deeply integrated with Tuozhu 3D printers. After design completion, directly send to your Tuozhu printer without complicated settings and file conversion.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <i class="fa-solid fa-check-circle text-brand-color mr-3"></i>
                    <span className="text-secondary">自动切片与参数优化</span>
                  </li>
                  <li className="flex items-center">
                    <i class="fa-solid fa-check-circle text-brand-color mr-3"></i>
                    <span className="text-secondary">支持多台打印机管理</span>
                  </li>
                  <li className="flex items-center">
                    <i class="fa-solid fa-check-circle text-brand-color mr-3"></i>
                    <span className="text-secondary">打印进度实时监控</span>
                  </li>
                  <li className="flex items-center">
                    <i class="fa-solid fa-check-circle text-brand-color mr-3"></i>
                    <span className="text-secondary">耗材使用预测与提醒</span>
                  </li>
                </ul>
                <Link to="/tuozhu-integration">
                  <CTAButton type="online" fullWidth={false} asChild={true} />
                </Link>
              </div>
              <div className="md:w-1/2 bg-gray-100">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=3D%20printer%20in%20workshop%2C%20modern%20technology%2C%20clean%20environment&sign=df4a0c62b76e9056f80534bbc67789af" 
                  alt="Tuozhu 3D Printer Integration" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Tutorials and Templates Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">教程与模板库</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Tutorials and template library</span>
            </h2>
            <p className="text-secondary">快速上手，从模仿到创新</p>
            <p className="text-sm text-tertiary mt-1">Get started quickly, from imitation to innovation</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6">视频教程</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white rounded-lg overflow-hidden shadow-sm">
                    <div className="aspect-video bg-gray-200 relative">
                      <i class="fa-solid fa-play absolute left-1/2 top-1/2 text-black text-2xl transform -translate-x-1/2 -translate-y-1/2"></i>
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium">教程标题 {i}</p>
                      <p className="text-xs text-tertiary">{i}:{i < 10 ? '0' : ''}{i} 分钟</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link to="/tutorials" className="text-brand-color font-medium hover:text-brand-color-dark transition-colors">
                  查看全部教程 {MICROCOPY.ARROW_RIGHT}
                </Link>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6">模板库</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white rounded-lg overflow-hidden shadow-sm">
                    <div className="aspect-square bg-gray-200">
                      <img 
                        src={`https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=3D%20model%20template%2C%20design%20example%2C%20minimalist%20style&sign=0dfc9eca3f4bbb59257617903efae276`} 
                        alt={`Template ${i}`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium">模板名称 {i}</p>
                      <p className="text-xs text-tertiary">可编辑 · 免费</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link to="/templates" className="text-brand-color font-medium hover:text-brand-color-dark transition-colors">
                  浏览全部模板 {MICROCOPY.ARROW_RIGHT}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-brand-color to-brand-color-dark text-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="block">开始你的在线创作之旅</span>
              <span className="block text-sm md:text-base font-normal mt-1 opacity-90">Start your online creative journey</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">
              <span className="block">无需信用卡，免费开始使用基础功能</span>
              <span className="block text-sm mt-2 opacity-80">No credit card required, start using basic features for free</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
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