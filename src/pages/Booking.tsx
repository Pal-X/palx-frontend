import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';
import { toast } from 'sonner';

// Booking page data
const stores = [
  {
    id: 1,
    name_cn: "北京三里屯店",
    name_en: "Beijing Sanlitun Store",
    address_cn: "北京市朝阳区三里屯路19号太古里北区N8-30",
    address_en: "N8-30, North District, Taikoo Li, 19 Sanlitun Road, Chaoyang District, Beijing"
  },
  {
    id: 2,
    name_cn: "上海新天地店",
    name_en: "Shanghai Xintiandi Store",
    address_cn: "上海市黄浦区兴业路123弄6号",
    address_en: "No.6, Lane 123, Xingye Road, Huangpu District, Shanghai"
  },
  {
    id: 3,
    name_cn: "广州天河店",
    name_en: "Guangzhou Tianhe Store",
    address_cn: "广州市天河区天河路385号太古汇商场M层53号",
    address_en: "No.53, M Floor, TaiKoo Hui Mall, 385 Tianhe Road, Tianhe District, Guangzhou"
  },
  {
    id: 4,
    name_cn: "深圳南山店",
    name_en: "Shenzhen Nanshan Store",
    address_cn: "深圳市南山区科技园南区高新南一道8号创维半导体设计大厦裙楼1层",
    address_en: "1st Floor, Podium Building, Skyworth Semiconductor Design Building, No.8, Gaoxin South 1st Road, Nanshan District, Shenzhen"
  }
];

const experienceLines = [
  {
    id: 1,
    name_cn: "DreamRoom",
    name_en: "DreamRoom",
    description_cn: "空间设计与家具打印",
    description_en: "Space design and furniture printing"
  },
  {
    id: 2,
    name_cn: "BotLab",
    name_en: "BotLab",
    description_cn: "模块化机器人创作",
    description_en: "Modular robot creation"
  },
  {
    id: 3,
    name_cn: "创意工坊",
    name_en: "Creative Workshop",
    description_cn: "自由创意设计与打印",
    description_en: "Free creative design and printing"
  }
];

const packages = [
  {
    id: 1,
    name_cn: "个人体验",
    name_en: "Personal Experience",
    price: 199,
    people: 1
  },
  {
    id: 2,
    name_cn: "亲子创意套装",
    name_en: "Parent-child Creative Set",
    price: 299,
    people: 2
  },
  {
    id: 3,
    name_cn: "情侣定制套装",
    name_en: "Couple Custom Set",
    price: 399,
    people: 2
  },
  {
    id: 4,
    name_cn: "朋友聚会套装",
    name_en: "Friend Gathering Set",
    price: 599,
    people: 4
  }
];

export default function Booking() {
  // Form state
  const [formData, setFormData] = useState({
    store: "",
    experienceLine: "",
    date: "",
    time: "",
    package: "",
    people: 1,
    name: "",
    phone: "",
    email: "",
    notes: ""
  });
  
  // Generate next 14 days for calendar
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);date.setDate(today.getDate() + i);
      dates.push(date);
    }
    
    return dates;
  };
  
  // Generate available time slots
  const generateTimeSlots = () => {
    return [
      "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"
    ];
  };
  
  // Handle form input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.store || !formData.experienceLine || !formData.date || !formData.time || !formData.package || !formData.name || !formData.phone || !formData.email) {
      toast.error("请填写所有必填字段 / Please fill in all required fields");
      return;
    }
    
    // Submit form data (in a real app, this would send data to a server)
    console.log("Form submitted:", formData);
    
    // Show success message
    toast.success("预约成功！我们会尽快与您联系确认详情。 / Booking successful! We will contact you soon to confirm details.");
    
    // Reset form (optional)
    // setFormData({
    //   store: "",
    //   experienceLine: "",
    //   date: "",
    //   time: "",
    //   package: "",
    //   people: 1,
    //   name: "",
    //   phone: "",
    //   email: "",
    //   notes: ""
    // });
  };
  
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="block">预约到店体验</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Book a session</span>
            </h1>
            <p className="text-xl text-secondary mb-8">
              <span className="block">选择门店、时间和体验项目，开启你的创意之旅</span>
              <span className="block mt-2 text-sm text-tertiary">Choose store, time and experience items to start your creative journey</span>
            </p>
          </div>
        </div>
      </section>
      
      {/* Booking Form Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Step 1: Store Selection */}
              <div className="bg-gray-50 rounded-xl p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">选择门店 / Select Store</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stores.map((store) => (
                    <div 
                      key={store.id}
                      onClick={() => setFormData(prev => ({ ...prev, store: store.id.toString() }))}
                      className={`p-4 rounded-lg cursor-pointer transition-colors ${formData.store === store.id.toString() ? 'bg-brand-color/10 border border-brand-color' : 'bg-white border border-gray-200 hover:bg-gray-50'}`}
                    >
                      <h3 className="font-medium mb-1">{store.name_cn}</h3>
                      <p className="text-sm text-tertiary mb-2">{store.name_en}</p>
                      <p className="text-sm text-secondary truncate">{store.address_cn}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Step 2: Experience Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Experience Line */}
                <div className="bg-gray-50 rounded-xl p-6 md:p-8">
                  <h2 className="text-2xl font-bold mb-6">体验线 / Experience Line</h2>
                  <select 
                    name="experienceLine"
                    value={formData.experienceLine}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-color focus:border-brand-color"
                  >
                    <option value="">请选择 / Please select</option>
                    {experienceLines.map((line) => (
                      <option key={line.id} value={line.id.toString()}>
                        {line.name_cn} - {line.description_cn}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* Package */}
                <div className="bg-gray-50 rounded-xl p-6 md:p-8">
                  <h2 className="text-2xl font-bold mb-6">套餐选择 / Select Package</h2>
                  <select 
                    name="package"
                    value={formData.package}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-color focus:border-brand-color"
                  >
                    <option value="">请选择 / Please select</option>
                    {packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id.toString()}>
                        {pkg.name_cn} - ¥{pkg.price} ({pkg.people}人)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Step 3: Date and Time */}
              <div className="bg-gray-50 rounded-xl p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">选择日期和时间 / Select Date and Time</h2>
                <div className="grid grid-cols-1 md:grid-cols-7 gap-2 mb-6">
                  {generateDates().map((date, index) => (
                    <div 
                      key={index}
                      onClick={() => setFormData(prev => ({ ...prev, date: date.toISOString().split('T')[0] }))}
                      className={`p-2 rounded-lg text-center cursor-pointer transition-colors ${formData.date === date.toISOString().split('T')[0] ? 'bg-brand-color text-black' : 'bg-white border border-gray-200 hover:bg-gray-50'}`}
                    >
                      <p className="text-xs">{['日', '一', '二', '三', '四', '五', '六'][date.getDay()]}</p>
                      <p className="font-medium">{date.getDate()}</p>
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                  {generateTimeSlots().map((time, index) => (
                    <div 
                      key={index}
                      onClick={() => setFormData(prev => ({ ...prev, time }))}
                      className={`p-2 rounded-lg text-center cursor-pointer transition-colors ${formData.time === time ? 'bg-brand-color text-black' : 'bg-white border border-gray-200 hover:bg-gray-50'}`}
                    >
                      <p>{time}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Step 4: Contact Information */}
              <div className="bg-gray-50 rounded-xl p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">联系人信息 / Contact Information</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-secondary mb-1">姓名 / Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-color focus:border-brand-color"
                        placeholder="请输入姓名 / Please enter your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-secondary mb-1">电话 / Phone *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-color focus:border-brand-color"
                        placeholder="请输入电话号码 / Please enter your phone number"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-secondary mb-1">邮箱 / Email *</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-color focus:border-brand-color"
                      placeholder="请输入邮箱地址 / Please enter your email address"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-secondary mb-1">备注信息 / Notes (Optional)</label>
                    <textarea 
                      id="notes" 
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-color focus:border-brand-color"
                      placeholder="请输入其他需要说明的信息 / Please enter any other information to note"
                    ></textarea>
                  </div>
                </div>
              </div>
              
              {/* Submit Button */}
              <div className="text-center">
                <CTAButton type="studio" fullWidth={true} asChild={false}>
                  确认预约 / Confirm Booking
                </CTAButton>
              </div>
            </form>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">
              <span className="block">预约常见问题</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Booking FAQ</span>
            </h2>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <h3 className="font-semibold mb-1">如何更改或取消我的预约？</h3>
              <p className="text-sm text-secondary">您可以在预约确认邮件中找到更改或取消链接，或致电客服进行操作。请至少提前24小时取消预约。</p>
            </div>
            
            <div className="bg-white p-4 rounded-lg">
              <h3 className="font-semibold mb-1">是否需要支付定金？</h3>
              <p className="text-sm text-secondary">是的，预约时需要支付总金额的30%作为定金，取消预约可退还（需提前24小时）。</p>
            </div>
            
            <div className="bg-white p-4 rounded-lg">
              <h3 className="font-semibold mb-1">可以自带设计文件吗？</h3>
              <p className="text-sm text-secondary">当然可以，您可以自带设计文件进行打印，我们的工作人员会帮助您调整和优化文件。</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-brand-color to-brand-color-dark text-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="block">有任何疑问？</span>
              <span className="block text-sm md:text-base font-normal mt-1 opacity-90">Any questions?</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">
              <span className="block">我们的客服团队随时为您提供帮助</span>
              <span className="block text-sm mt-2 opacity-80">Our customer service team is ready to help you at any time</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <CTAButton type="online" fullWidth={false} asChild={true} />
              </Link>
              <Link to="/faq">
                <CTAButton type="studio" fullWidth={false} asChild={true} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}