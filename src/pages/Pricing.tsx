import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';

// Pricing page data
const onlinePlans = [
  {
    name_cn: "免费版",
    name_en: "Free",
    price: "0",
    features: [
      "每月5个设计项目",
      "基础AI设计功能",
      "2D编辑器访问权限",
      "标准材料库",
      "社区模板（10个）",
      "基础客户支持"
    ],
    popular: false
  },
  {
    name_cn: "专业版",
    name_en: "Pro",
    price: "99",
    features: [
      "无限设计项目",
      "高级AI设计功能",
      "2D和3D编辑器访问权限",
      "完整材料库",
      "所有社区模板",
      "优先客户支持",
      "每月10次免费打印优惠券",
      "作品无水印"
    ],
    popular: true
  },
  {
    name_cn: "企业版",
    name_en: "Enterprise",
    price: "299",
    features: [
      "无限设计项目",
      "所有AI设计功能",
      "高级2D和3D编辑器",
      "专属材料库定制",
      "所有模板+自定义模板",
      "7×24小时专属客户支持",
      "每月30次免费打印优惠券",
      "团队协作功能",
      "高级API访问"
    ],
    popular: false
  }
];

const studioPackages = [
  {
    name_cn: "基础体验",
    name_en: "Basic Experience",
    price: "199",
    features: [
      "2小时创作时间",
      "1个设计项目",
      "专业设计师指导",
      "基础材料选择",
      "标准打印尺寸",
      "作品带走"
    ],
    popular: false
  },
  {
    name_cn: "高级创作",
    name_en: "Premium Creation",
    price: "399",
    features: [
      "4小时创作时间",
      "2个设计项目",
      "资深设计师一对一指导",
      "高级材料选择",
      "较大打印尺寸",
      "作品带走",
      "精美包装",
      "会员积分2倍"
    ],
    popular: true
  },
  {
    name_cn: "VIP套餐",
    name_en: "VIP Package",
    price: "899",
    features: [
      "8小时创作时间（可分2次使用）",
      "4个设计项目",
      "首席设计师全程指导",
      "所有材料免费使用",
      "最大打印尺寸",
      "作品带走",
      "豪华包装",
      "会员积分3倍",
      "优先预约权",
      "专属创作空间"
    ],
    popular: false
  }
];

const faqs = [
  {
    question_cn: "如何选择适合我的套餐？",
    question_en: "How to choose the right plan for me?",
    answer_cn: "根据你的使用频率和需求选择。如果是个人兴趣爱好，免费版或专业版可能足够；如果是商业用途或团队协作，建议选择企业版。",
    answer_en: "Choose based on your usage frequency and needs. If it's for personal interest, Free or Pro version may be sufficient; if it's for commercial use or team collaboration, Enterprise version is recommended."
  },
  {
    question_cn: "付费套餐可以退款吗？",
    question_en: "Can paid plans be refunded?",
    answer_cn: "是的，我们提供7天无理由退款保证。如果你在购买后7天内对服务不满意，可以申请全额退款。",
    answer_en: "Yes, we offer a 7-day no-questions-asked refund guarantee. If you are not satisfied with the service within 7 days of purchase, you can apply for a full refund."
  },
  {
    question_cn: "打印优惠券如何使用？",
    question_en: "How to use printing coupons?",
    answer_cn: "专业版和企业版用户每月会获得一定数量的打印优惠券，可以在下单打印时直接抵扣相应金额。",
    answer_en: "Pro and Enterprise users will receive a certain number of printing coupons each month, which can be directly deducted from the corresponding amount when placing print orders."
  },
  {
    question_cn: "可以升级或降级套餐吗？",
    question_en: "Can I upgrade or downgrade my plan?",
    answer_cn: "是的，你可以随时升级或降级你的套餐。升级将立即生效，降级将在当前计费周期结束后生效。",
    answer_en: "Yes, you can upgrade or downgrade your plan at any time. Upgrades take effect immediately, and downgrades take effect at the end of the current billing cycle."
  },
  {
    question_cn: "到店体验需要提前预约吗？",
    question_en: "Do I need to make an appointment for in-store experience?",
    answer_cn: "是的，为了确保你能获得良好的体验，建议提前至少24小时通过我们的网站或APP预约。",
    answer_en: "Yes, to ensure you have a good experience, it is recommended to make an appointment through our website or APP at least 24 hours in advance."
  },
  {
    question_cn: "团队协作功能包含什么？",
    question_en: "What does the team collaboration feature include?",
    answer_cn: "企业版的团队协作功能包括多用户实时编辑、角色权限管理、项目共享和评论功能，方便团队成员共同完成设计项目。",
    answer_en: "Enterprise team collaboration features include multi-user real-time editing, role permission management, project sharing and commenting functions, facilitating team members to complete design projects together."
  }
];

export default function Pricing() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="block">PalX 价格方案</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">PalX Pricing</span>
            </h1>
            <p className="text-xl text-secondary mb-8">
              <span className="block">选择最适合你的创意解决方案</span>
              <span className="block mt-2 text-sm text-tertiary">Choose the creative solution that best suits you</span>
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
      
      {/* Online Plans Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">PalX Online</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">在线创意平台</span>
            </h2>
            <p className="text-secondary">灵活的订阅方案，满足不同用户的在线创作需求</p>
            <p className="text-sm text-tertiary mt-1">Flexible subscription plans to meet different users' online creation needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {onlinePlans.map((plan, index) => (
              <div 
                key={index} 
                className={`bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 relative ${
                  plan.popular ? 'border-2 border-brand-color transform md:-translate-y-4' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-brand-color text-black text-center py-1 text-sm font-medium">
                    最受欢迎
                  </div>
                )}
                <div className={`p-8 ${plan.popular ? 'pt-10' : ''}`}>
                  <h3 className="text-2xl font-bold mb-1">{plan.name_cn}</h3>
                  <p className="text-sm text-tertiary mb-6">{plan.name_en}</p>
                  
                  <div className="mb-8">
                    <span className="text-4xl font-bold">¥{plan.price}</span>
                    {plan.price !== "0" && <span className="text-secondary">/月</span>}
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <i class="fa-solid fa-check text-brand-color mt-1 mr-3"></i>
                        <span className="text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link to={`/signup?plan=${plan.name_en.toLowerCase()}`}>
                    <CTAButton 
                      type={plan.popular ? "online" : "studio"} 
                      fullWidth={true} 
                      asChild={true} 
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Studio Packages Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">PalX Studio</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">线下体验套餐</span>
            </h2>
            <p className="text-secondary">专业的到店创作体验，包含设备使用和指导服务</p>
            <p className="text-sm text-tertiary mt-1">Professional in-store creative experience, including equipment use and guidance services</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {studioPackages.map((pkg, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 relative ${
                  pkg.popular ? 'border-2 border-brand-color transform md:-translate-y-4' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-brand-color text-black text-center py-1 text-sm font-medium">
                    最受欢迎
                  </div>
                )}
                <div className={`p-8 ${pkg.popular ? 'pt-10' : ''}`}>
                  <h3 className="text-2xl font-bold mb-1">{pkg.name_cn}</h3>
                  <p className="text-sm text-tertiary mb-6">{pkg.name_en}</p>
                  
                  <div className="mb-8">
                    <span className="text-4xl font-bold">¥{pkg.price}</span>
                    <span className="text-secondary">/人/次</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <i class="fa-solid fa-check text-brand-color mt-1 mr-3"></i>
                        <span className="text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link to="/booking?package={pkg.name_en.toLowerCase()}">
                    <CTAButton 
                      type={pkg.popular ? "online" : "studio"} 
                      fullWidth={true} 
                      asChild={true} 
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="block">常见问题</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Frequently asked questions</span>
            </h2>
            <p className="text-secondary">关于PalX价格和服务的常见疑问解答</p>
            <p className="text-sm text-tertiary mt-1">Frequently asked questions about PalX pricing and services</p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold mb-3">{faq.question_cn}</h3>
                <p className="text-sm text-tertiary mb-4">{faq.question_en}</p>
                <p className="text-secondary">{faq.answer_cn}</p>
                <p className="text-sm text-tertiary mt-3">{faq.answer_en}</p>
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
              <span className="block">准备好开始你的创意之旅了吗？</span>
              <span className="block text-sm md:text-base font-normal mt-1 opacity-90">Ready to start your creative journey?</span>
            </h2>
            <p className="text-xl mb-8 opacity-90">
              <span className="block">选择适合你的方案，释放无限创造力</span>
              <span className="block text-sm mt-2 opacity-80">Choose the plan that suits you and unleash unlimited creativity</span>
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