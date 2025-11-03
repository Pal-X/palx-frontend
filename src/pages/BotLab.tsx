import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';

// BotLab experience line data
const processSteps = [
  {
    step: "01",
    title_cn: "选择机器人类型",
    title_en: "Choose robot type",
    description_cn: "从多种机器人类型中选择，如服务机器人、教育机器人、创意机器人等",
    description_en: "Choose from multiple robot types, such as service robots, educational robots, creative robots, etc."
  },
  {
    step: "02",
    title_cn: "设计外观与结构",
    title_en: "Design appearance and structure",
    description_cn: "使用我们的3D编辑器设计机器人的外观和机械结构",
    description_en: "Use our 3D editor to design the appearance and mechanical structure of the robot"
  },
  {
    step: "03",
    title_cn: "选择功能模块",
    title_en: "Select functional modules",
    description_cn: "从多种传感器和执行器中选择，定制机器人功能",
    description_en: "Select from multiple sensors and actuators to customize robot functions"
  },
  {
    step: "04",
    title_cn: "编写控制程序",
    title_en: "Write control program",
    description_cn: "使用图形化编程界面编写机器人控制逻辑，无需编程经验",
    description_en: "Write robot control logic using a graphical programming interface, no programming experience required"
  },
  {
    step: "05",
    title_cn: "打印与组装",
    title_en: "Print and assemble",
    description_cn: "3D打印机器人零部件，现场组装并测试",
    description_en: "3D print robot parts, assemble and test on site"
  }
];

const features = [
  {
    title_cn: "模块化设计",
    title_en: "Modular design",
    description_cn: "所有机器人组件都采用模块化设计，方便组装和升级",
    description_en: "All robot components adopt modular design for easy assembly and upgrading"
  },
  {
    title_cn: "图形化编程",
    title_en: "Graphical programming",
    description_cn: "无需编程基础，通过拖拽积木块即可编写机器人程序",
    description_en: "No programming foundation required, robot programs can be written by dragging blocks"
  },
  {
    title_cn: "丰富传感器",
    title_en: "Rich sensors",
    description_cn: "提供多种传感器选项，如红外、超声波、光线、温度等",
    description_en: "Provide multiple sensor options, such as infrared, ultrasonic, light, temperature, etc."
  },
  {
    title_cn: "开源硬件",
    title_en: "Open source hardware",
    description_cn: "所有硬件设计开源，支持二次开发和扩展",
    description_en: "All hardware designs are open source, supporting secondary development and expansion"
  },
  {
    title_cn: "教育课程",
    title_en: "Educational courses",
    description_cn: "配套STEM教育课程，边玩边学编程和物理知识",
    description_en: "Supporting STEM education courses, learning programming and physics knowledge while playing"
  }
];

const outputItems = [
  {
    name_cn: "机器人主体",
    name_en: "Robot body",
    description_cn: "3D打印的机器人外壳和结构部件",
    description_en: "3D printed robot shell and structural components"
  },
  {
    name_cn: "控制主板",
    name_en: "Control motherboard",
    description_cn: "集成微处理器、电机驱动和传感器接口的控制板",
    description_en: "Control board integrating microprocessor, motor driver and sensor interface"
  },
  {
    name_cn: "传感器套件",
    name_en: "Sensor kit",
    description_cn: "根据选择的功能配置的各种传感器",
    description_en: "Various sensors configured according to selected functions"
  },
  {
    name_cn: "执行器",
    name_en: "Actuators",
    description_cn: "电机、舵机等运动控制部件",
    description_en: "Motion control components such as motors and servos"
  },
  {
    name_cn: "电源模块",
    name_en: "Power module",
    description_cn: "电池和充电系统",
    description_en: "Battery and charging system"
  },
  {
    name_cn: "编程软件",
    name_en: "Programming software",
    description_cn: "配套的图形化编程软件和教程",
    description_en: "Supporting graphical programming software and tutorials"
  }
];

const faqs = [
  {
    question_cn: "BotLab适合什么年龄段的用户？",
    question_en: "What age group is BotLab suitable for?",
    answer_cn: "BotLab适合8岁以上的儿童和成年人，我们提供不同难度级别的课程和套件，从入门到专业都有覆盖。",
    answer_en: "BotLab is suitable for children aged 8 and above, as well as adults. We provide courses and kits of different difficulty levels, covering everything from beginners to professionals."
  },
  {
    question_cn: "完成一个机器人项目需要多长时间？",
    question_en: "How long does it take to complete a robot project?",
    answer_cn: "基础机器人项目通常需要2-3小时完成设计、打印和组装，复杂项目可能需要更长时间。",
    answer_en: "Basic robot projects usually take 2-3 hours to complete design, printing and assembly, while complex projects may take longer."
  },
  {
    question_cn: "需要编程经验吗？",
    question_en: "Do I need programming experience?",
    answer_cn: "不需要，我们的图形化编程界面非常直观，即使没有编程经验也能快速上手。",
    answer_en: "No, our graphical programming interface is very intuitive, and even without programming experience, you can quickly get started."
  },
  {
    question_cn: "机器人可以做哪些事情？",
    question_en: "What can the robot do?",
    answer_cn: "根据你选择的功能模块，机器人可以实现避障、跟随、绘画、抓取、监测环境等多种功能。",
    answer_en: "According to the functional modules you choose, the robot can achieve various functions such as obstacle avoidance, following, drawing, grabbing, and environmental monitoring."
  },
  {
    question_cn: "打印材料是否安全？",
    question_en: "Is the printing material safe?",
    answer_cn: "我们使用环保无毒的PLA材料进行打印，对人体无害，适合儿童使用。",
    answer_en: "We use environmentally friendly and non-toxic PLA materials for printing, which are harmless to the human body and suitable for children."
  }
];

export default function BotLab() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="block">BotLab</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Modular robot creation workshop</span>
            </h1>
            <p className="text-xl text-secondary mb-8">
              <span className="block">设计、打印、组装属于你的智能机器人，学习编程与机械原理</span>
              <span className="block mt-2 text-sm text-tertiary">Design, print, and assemble your own intelligent robot, learn programming and mechanical principles</span>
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
              <span className="block">创作流程</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Creation process</span>
            </h2>
            <p className="text-secondary">从设计到组装的完整机器人制作体验</p>
            <p className="text-sm text-tertiary mt-1">Complete robot making experience from design to assembly</p>
          </div>
          
          <div className="relative">
            {/* Vertical line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2"></div>
            
            <div className="space-y-16 md:space-y-0">
              {processSteps.map((step, index) => (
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
                          "Robot type selection interface, modern UI design",
                          "3D robot design software interface, mechanical structure",
                          "Electronic components and modules for robots",
                          "Graphical programming interface for robot control",
                          "Hands assembling 3D printed robot parts"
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
      
      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">产品特点</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Product features</span>
            </h2>
            <p className="text-secondary">了解BotLab机器人套件的核心优势</p>
            <p className="text-sm text-tertiary mt-1">Learn about the core advantages of BotLab robot kits</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-color-transparent rounded-full flex items-center justify-center mb-4">
                  <i class={`fa-solid fa-${["cubes", "code", "microchip", "code-branch", "graduation-cap"][index]} text-xl text-brand-color`}></i>
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title_cn}</h3>
                <p className="text-sm text-tertiary mb-4">{feature.title_en}</p>
                <p className="text-secondary text-sm">{feature.description_cn}</p>
                <p className="text-xs text-tertiary mt-3">{feature.description_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Output List Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">输出清单</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Output list</span>
            </h2>
            <p className="text-secondary">完成BotLab体验后你将获得的所有物品</p>
            <p className="text-sm text-tertiary mt-1">All items you will get after completing BotLab experience</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {outputItems.map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-brand-color-transparent rounded-full flex items-center justify-center mr-4">
                      <i class={`fa-solid fa-${["robot", "microchip", "sensor", "cog", "battery", "laptop-code"][index]} text-lg text-brand-color`}></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{item.name_cn}</h3>
                      <p className="text-sm text-tertiary">{item.name_en}</p>
                    </div>
                  </div>
                  <p className="text-secondary text-sm pl-14">{item.description_cn}</p>
                  <p className="text-xs text-tertiary mt-1 pl-14">{item.description_en}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">常见问题</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Frequently asked questions</span>
            </h2>
            <p className="text-secondary">解答你对BotLab体验的疑惑</p>
            <p className="text-sm text-tertiary mt-1">Answer your questions about BotLab experience</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-xl font-bold mb-3">{faq.question_cn}</h3>
                  <p className="text-sm text-tertiary mb-4">{faq.question_en}</p>
                  <p className="text-secondary">{faq.answer_cn}</p>
                  <p className="text-sm text-tertiary mt-3">{faq.answer_en}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-brand-color to-brand-color-dark text-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="block">创造属于你的智能机器人</span>
              <span className="block text-sm md:text-base font-normal mt-1 opacity-90">Create your own intelligent robot</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">
              <span className="block">在BotLab，每个人都能成为机器人设计师和工程师</span>
              <span className="block text-sm mt-2 opacity-80">At BotLab, everyone can become a robot designer and engineer</span>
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