import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';

// PalX Studio page data
const processSteps = [
  {
    step: "01",
    title_cn: "线上预约",
    title_en: "Online booking",
    description_cn: "选择门店、时间和体验项目，提前锁定你的创作时段",
    description_en: "Choose store, time and experience items to lock your creative time in advance"
  },
  {
    step: "02",
    title_cn: "到店设计",
    title_en: "In-store design",
    description_cn: "使用专业设备和指导，完成你的专属设计",
    description_en: "Complete your exclusive design using professional equipment and guidance"
  },
  {
    step: "03",
    title_cn: "打印制作",
    title_en: "Print production",
    description_cn: "现场3D打印或手工组装，见证作品从数字到实体的诞生",
    description_en: "On-site 3D printing or manual assembly, witnessing the birth of works from digital to physical"
  },
  {
    step: "04",
    title_cn: "带走成品",
    title_en: "Take away finished product",
    description_cn: "完成后立即带走你的作品，或选择配送服务送到指定地址",
    description_en: "Take your work away immediately after completion, or choose delivery service to send to the specified address"
  }
];

const stores = [
  {
    name_cn: "北京三里屯店",
    name_en: "Beijing Sanlitun Store",
    address_cn: "北京市朝阳区三里屯路19号太古里北区N8-30",
    address_en: "N8-30, North District, Taikoo Li, 19 Sanlitun Road, Chaoyang District, Beijing",
    phone: "+86 10 8888 7777",
    hours_cn: "周一至周五: 10:00 - 21:00",
    hours_en: "Monday-Friday: 10:00 - 21:00",
    hours_weekend_cn: "周六至周日: 09:00 - 22:00",
    hours_weekend_en: "Saturday-Sunday: 09:00 - 22:00",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20retail%20store%20exterior%2C%20glass%20facade%2C%20urban%20location&sign=cec91dd5af324697ceaca2bdf230c214"
  },
  {
    name_cn: "上海新天地店",
    name_en: "Shanghai Xintiandi Store",
    address_cn: "上海市黄浦区兴业路123弄6号",
    address_en: "No.6, Lane 123, Xingye Road, Huangpu District, Shanghai",
    phone: "+86 21 6666 5555",
    hours_cn: "周一至周五: 10:00 - 21:00",
    hours_en: "Monday-Friday: 10:00 - 21:00",
    hours_weekend_cn: "周六至周日: 09:00 - 22:00",
    hours_weekend_en: "Saturday-Sunday: 09:00 - 22:00",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20retail%20store%20interior%2C%20creative%20workspace%2C%203D%20printers&sign=0b4eb50af4562c09d6ab143c875bff00"
  },
  {
    name_cn: "广州天河店",
    name_en: "Guangzhou Tianhe Store",
    address_cn: "广州市天河区天河路385号太古汇商场M层53号",
    address_en: "No.53, M Floor, TaiKoo Hui Mall, 385 Tianhe Road, Tianhe District, Guangzhou",
    phone: "+86 20 3333 2222",
    hours_cn: "周一至周五: 10:00 - 21:00",
    hours_en: "Monday-Friday: 10:00 - 21:00",
    hours_weekend_cn: "周六至周日: 09:00 - 22:00",
    hours_weekend_en: "Saturday-Sunday: 09:00 - 22:00",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20store%20interior%2C%20creative%20design%20studio%2C%20people%20working&sign=dbe1752b14a042ea74e6d121da8c4a40"
  }
];

const packages = [
  {
    name_cn: "亲子创意套装",
    name_en: "Parent-child Creative Set",
    description_cn: "适合6-12岁儿童与家长共同完成的创意项目，包含3D打印和手工组装",
    description_en: "Creative projects suitable for children aged 6-12 and parents to complete together, including 3D printing and manual assembly",
    price: "299",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Parent%20and%20child%20working%20on%203D%20printing%20project%2C%20happy%20expression&sign=56e6946bbb17049d457dbdcdc4e34bd4"
  },
  {
    name_cn: "情侣定制套装",
    name_en: "Couple Custom Set",
    description_cn: "为情侣设计的互动创作体验，共同完成可拼接的双人作品",
    description_en: "Interactive creative experience designed for couples to complete拼接的双人作品",
    price: "399",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Couple%20working%20on%20creative%20project%2C%203D%20design%20together&sign=c9f49c9b5bda36e741dd8598bfaf4505"
  },
  {
    name_cn: "朋友聚会套装",
    name_en: "Friend Gathering Set",
    description_cn: "适合3-5人小组的创意挑战，完成团队协作项目并带走个人作品",
    description_en: "Creative challenges suitable for groups of 3-5 people to complete team collaboration projects and take away personal works",
    price: "599",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Group%20of%20friends%20working%20on%20creative%20project%2C%20collaborative%20design&sign=9249f5b6349a0729234feeaabe0faafc"
  }
];

const membershipBenefits = [
  {
    level_cn: "银卡会员",
    level_en: "Silver Member",
    points_cn: "消费1元累积1积分",
    points_en: "1 point for every 1 yuan spent",
    benefits: [
      "生日当月免费体验一次基础项目",
      "常规项目9折优惠",
      "会员专属活动邀请"
    ]
  },
  {
    level_cn: "金卡会员",
    level_en: "Gold Member",
    points_cn: "消费1元累积1.5积分",
    points_en: "1.5 points for every 1 yuan spent",
    benefits: [
      "生日当月免费体验一次高级项目",
      "常规项目8折优惠",
      "优先预约权",
      "每月一次免费材料升级",
      "专属客服顾问"
    ]
  },
  {
    level_cn: "钻石会员",
    level_en: "Diamond Member",
    points_cn: "消费1元累积2积分",
    points_en: "2 points for every 1 yuan spent",
    benefits: [
      "生日当月免费体验一次VIP项目",
      "常规项目7折优惠",
      "专属创作空间",
      "无限次免费材料升级",
      "优先参加新品体验",
      "年度会员专属礼品"
    ]
  }
];

export default function PalXStudio() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedStore, setSelectedStore] = useState<string | null>(null);
  
  // Generate next 7 days for calendar
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    
    return dates;
  };
  
  // Generate available time slots
  const generateTimeSlots = () => {
    return [
      "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"
    ];
  };
  
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-white to-gray-50 py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute right-0 top-0 w-full h-full bg-brand-color/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="block">PalX Studio</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Creative space, physical experience</span>
            </h1>
            <p className="text-xl text-secondary mb-8">
              <span className="block">线下创意空间，专业设备与指导，打造专属作品</span>
              <span className="block mt-2 text-sm text-tertiary">Offline creative space, professional equipment and guidance to create exclusive works</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <CTAButton type="studio" fullWidth={false} asChild={true} />
              </Link>
              <Link to="/stores">
                <CTAButton type="online" fullWidth={false} asChild={true} />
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
              <span className="block">到店流程</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">In-store process</span>
            </h2>
            <p className="text-secondary">简单四步，完成从设计到成品的全过程</p>
            <p className="text-sm text-tertiary mt-1">Simple four steps to complete the entire process from design to finished product</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step number */}
                <div className="w-16 h-16 rounded-full bg-brand-color text-black flex items-center justify-center font-bold text-xl mb-6 mx-auto">
                  {step.step}
                </div>
                
                {/* Connecting line for desktop */}
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 z-0"></div>
                )}
                
                <h3 className="text-xl font-bold mb-3 text-center">{step.title_cn}</h3>
                <p className="text-sm text-tertiary mb-4 text-center">{step.title_en}</p>
                <p className="text-secondary text-center">{step.description_cn}</p>
                <p className="text-sm text-tertiary mt-2 text-center">{step.description_en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Booking Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2 p-8 md:p-12 bg-brand-color text-black">
                <h2 className="text-3xl font-bold mb-6">立即预约体验</h2>
                <p className="mb-8 opacity-90">
                  选择最近的门店和合适的时间，开启你的创意之旅
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-3">选择门店</h3>
                    <div className="space-y-2">
                      {stores.slice(0, 3).map((store, index) => (
                        <div 
                          key={index}
                          onClick={() => setSelectedStore(store.name_cn)}
                          className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedStore === store.name_cn ? 'bg-white/20' : 'bg-white/10 hover:bg-white/20'}`}
                        >
                          <p className="font-medium">{store.name_cn}</p>
                          <p className="text-sm opacity-80">{store.address_cn.split('，')[0]}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-3">选择日期</h3>
                    <div className="grid grid-cols-7 gap-2">
                      {generateDates().map((date, index) => (
                        <div 
                          key={index}
                          onClick={() => setSelectedDate(date.toISOString().split('T')[0])}
                          className={`p-2 rounded-lg text-center cursor-pointer transition-colors ${selectedDate === date.toISOString().split('T')[0] ? 'bg-white/20' : 'bg-white/10 hover:bg-white/20'}`}
                        >
                          <p className="text-xs">{['日', '一', '二', '三', '四', '五', '六'][date.getDay()]}</p>
                          <p className="font-medium">{date.getDate()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-3">选择时间</h3>
                    <div className="grid grid-cols-4 gap-2">
                      {generateTimeSlots().map((time, index) => (
                        <div 
                          key={index}
                          onClick={() => setSelectedTime(time)}
                          className={`p-2 rounded-lg text-center cursor-pointer transition-colors ${selectedTime === time ? 'bg-white/20' : 'bg-white/10 hover:bg-white/20'}`}
                        >
                          <p>{time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <Link to="/booking">
                    <CTAButton type="studio" fullWidth={true} asChild={true} />
                  </Link>
                </div>
              </div>
              
              <div className="md:w-1/2 p-8 md:p-12">
                <h2 className="text-3xl font-bold mb-6">为什么选择到店体验</h2>
                
                <ul className="space-y-6">
                  <li className="flex">
                    <div className="flex-shrink-0 w-10 h-10 bg-brand-color-transparent rounded-full flex items-center justify-center mr-4">
                      <i class="fa-solid fa-microchip text-brand-color"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">专业级设备</h3>
                      <p className="text-secondary">使用高精度工业级3D打印机和专业设计工具，获得更好的创作体验</p>
                    </div>
                  </li>
                  
                  <li className="flex">
                    <div className="flex-shrink-0 w-10 h-10 bg-brand-color-transparent rounded-full flex items-center justify-center mr-4">
                      <i class="fa-solid fa-user-graduate text-brand-color"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">专业指导</h3>
                      <p className="text-secondary">设计师现场指导，解决创作过程中的各种问题</p>
                    </div>
                  </li>
                  
                  <li className="flex">
                    <div className="flex-shrink-0 w-10 h-10 bg-brand-color-transparent rounded-full flex items-center justify-center mr-4">
                      <i class="fa-solid fa-users text-brand-color"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">社交体验</h3>
                      <p className="text-secondary">与志同道合的创作者交流，分享创意和技巧</p>
                    </div>
                  </li>
                  
                  <li className="flex">
                    <div className="flex-shrink-0 w-10 h-10 bg-brand-color-transparent rounded-full flex items-center justify-center mr-4">
                      <i class="fa-solid fa-box-open text-brand-color"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">丰富材料</h3>
                      <p className="text-secondary">多种专业打印材料可选，满足不同创作需求</p>
                    </div>
                  </li>
                  
                  <li className="flex">
                    <div className="flex-shrink-0 w-10 h-10 bg-brand-color-transparent rounded-full flex items-center justify-center mr-4">
                      <i class="fa-solid fa-clock text-brand-color"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">即时成果</h3>
                      <p className="text-secondary">现场完成制作，立即带走你的作品，无需等待物流</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Stores Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">门店信息</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Store information</span>
            </h2>
            <p className="text-secondary">我们在全国主要城市设有创意工坊，欢迎前来体验</p>
            <p className="text-sm text-tertiary mt-1">We have creative workshops in major cities across the country, welcome to experience</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stores.map((store, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={store.imageUrl} 
                    alt={store.name_cn} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{store.name_cn}</h3>
                  <p className="text-sm text-tertiary mb-4">{store.name_en}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start">
                      <i class="fa-solid fa-map-marker text-brand-color mt-1 mr-3"></i>
                      <span className="text-secondary text-sm">{store.address_cn}</span>
                    </div>
                    <div className="flex items-center">
                      <i class="fa-solid fa-phone text-brand-color mr-3"></i>
                      <span className="text-secondary">{store.phone}</span>
                    </div>
                    <div className="flex items-start">
                      <i class="fa-solid fa-clock text-brand-color mt-1 mr-3"></i>
                      <div>
                        <p className="text-secondary text-sm">{store.hours_cn}</p>
                        <p className="text-sm text-tertiary">{store.hours_weekend_cn}</p>
                      </div>
                    </div>
                  </div>
                  
                  <Link to="/booking" className="block w-full">
                    <CTAButton type="studio" fullWidth={true} asChild={true} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Packages Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">推荐套装</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Recommended packages</span>
            </h2>
            <p className="text-secondary">为不同人群设计的专属创作体验</p>
            <p className="text-sm text-tertiary mt-1">Exclusive creative experiences designed for different groups of people</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={pkg.imageUrl} 
                    alt={pkg.name_cn} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{pkg.name_cn}</h3>
                  <p className="text-sm text-tertiary mb-4">{pkg.name_en}</p>
                  
                  <p className="text-secondary mb-6">{pkg.description_cn}</p>
                  <p className="text-sm text-tertiary mb-6">{pkg.description_en}</p>
                  
                  <div className="flex items-end justify-between mb-6">
                    <div>
                      <span className="text-3xl font-bold text-brand-color">¥{pkg.price}</span>
                      <span className="text-secondary">/人</span>
                    </div>
                    <Link to="/booking">
                      <CTAButton type="studio" fullWidth={false} asChild={true} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Membership Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">会员积分体系</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Membership points system</span>
            </h2>
            <p className="text-secondary">消费累积积分，升级会员等级，享受更多专属权益</p>
            <p className="text-sm text-tertiary mt-1">Accumulate points through consumption, upgrade membership levels, and enjoy more exclusive benefits</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {membershipBenefits.map((level, index) => (
              <div key={index} className={`bg-gray-50 rounded-xl p-8 relative overflow-hidden ${
                index === 1 ? 'bg-gradient-to-br from-brand-color/5 to-brand-color/10 border border-brand-color/20' : ''
              }`}>
                {index === 1 && (
                  <div className="absolute top-0 right-0 bg-brand-color text-black text-xs font-bold px-4 py-1">
                    最受欢迎
                  </div>
                )}
                
                <h3 className="text-2xl font-bold mb-2">{level.level_cn}</h3>
                <p className="text-sm text-tertiary mb-6">{level.level_en}</p>
                
                <div className="mb-6 p-4 bg-white rounded-lg">
                  <p className="text-secondary">{level.points_cn}</p>
                  <p className="text-sm text-tertiary">{level.points_en}</p>
                </div>
                
                <h4 className="text-lg font-semibold mb-4">会员权益</h4>
                <ul className="space-y-3 mb-8">
                  {level.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start">
                      <i class="fa-solid fa-check text-brand-color mt-1 mr-3"></i>
                      <span className="text-secondary">{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <Link to="/membership" className="block w-full">
                  <CTAButton type={index === 1 ? "online" : "studio"} fullWidth={true} asChild={true} />
                </Link>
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
              <span className="block">来PalX Studio开启你的创作之旅</span>
              <span className="block text-sm md:text-base font-normal mt-1 opacity-90">Start your creative journey at PalX Studio</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">
              <span className="block">专业设备、贴心指导、创意氛围，期待你的光临</span>
              <span className="block text-sm mt-2 opacity-80">Professional equipment, attentive guidance, creative atmosphere, looking forward to your visit</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <CTAButton type="studio" fullWidth={false} asChild={true} />
              </Link>
              <Link to="/stores">
                <CTAButton type="online" fullWidth={false} asChild={true} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}