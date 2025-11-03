import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CTAButton } from '@/components/Button';
import { MICROCOPY } from '@/lib/constants';

// Cases page data
const allCases = [
  {
    id: 1,
    title_cn: "现代简约风格家居改造",
    title_en: "Modern Minimalist Home Renovation",
    category: "DreamRoom",
    description_cn: "将一个传统客厅改造为现代简约风格的多功能空间，包含定制沙发、茶几和书架。",
    description_en: "Transforming a traditional living room into a modern minimalist multifunctional space with custom sofas, coffee tables, and bookshelves.",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20minimalist%20living%20room%2C%203D%20printed%20furniture%2C%20clean%20design&sign=9a57642c9f179942a3b654d3d418d693",
    author: "张华",
    authorLocation: "上海",
    date: "2023-10-15",
    likes: 128,
    comments: 32
  },
  {
    id: 2,
    title_cn: "儿童智能陪伴机器人",
    title_en: "Children's Intelligent Companion Robot",
    category: "BotLab",
    description_cn: "为5岁儿童设计的智能陪伴机器人，具有语音交互、故事讲述和教育游戏功能。",
    description_en: "An intelligent companion robot designed for 5-year-old children, with voice interaction, story telling, and educational game functions.",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Colorful%20children%27s%20robot%2C%20educational%20toy%2C%203D%20printed&sign=fc2d36919abe37c5a5e9e5504359fe56",
    author: "李明",
    authorLocation: "北京",
    date: "2023-09-22",
    likes: 205,
    comments: 47
  },
  {
    id: 3,
    title_cn: "咖啡店定制杯架与装饰",
    title_en: "Custom Coffee Shop Cup Holders & Decorations",
    category: "Creative",
    description_cn: "为小型咖啡店设计的系列定制杯架和墙面装饰，提升店铺独特风格。",
    description_en: "A series of custom cup holders and wall decorations designed for small coffee shops to enhance the unique style of the store.",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Coffee%20shop%20with%203D%20printed%20decorations%20and%20cup%20holders&sign=f9c9933575644981df355cdd73251ec9",
    author: "刘伟",
    authorLocation: "深圳",
    date: "2023-11-05",
    likes: 93,
    comments: 18
  },
  {
    id: 4,
    title_cn: "办公室空间优化解决方案",
    title_en: "Office Space Optimization Solution",
    category: "DreamRoom",
    description_cn: "为初创公司设计的灵活办公空间解决方案，包含可组合工作桌和收纳系统。",
    description_en: "A flexible office space solution designed for startups, including combinable work desks and storage systems.",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern%20office%20space%2C%20flexible%20furniture%2C%203D%20printed%20organizers&sign=e55bd49d2089aa0773295ed854046af9",
    author: "王芳",
    authorLocation: "广州",
    date: "2023-10-30",
    likes: 156,
    comments: 29
  },
  {
    id: 5,
    title_cn: "智能家居控制器外壳",
    title_en: "Smart Home Controller Enclosure",
    category: "Creative",
    description_cn: "为智能家居系统设计的美观实用的控制器外壳，支持多种主流控制板。",
    description_en: "A beautiful and practical controller enclosure designed for smart home systems, supporting various mainstream control boards.",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Smart%20home%20controller%20enclosure%2C%203D%20printed%2C%20modern%20design&sign=c1806a80fe8034683d406a03e8d49c85",
    author: "陈强",
    authorLocation: "杭州",
    date: "2023-11-12",
    likes: 87,
    comments: 15
  },
  {
    id: 6,
    title_cn: "教育编程机器人套件",
    title_en: "Educational Programming Robot Kit",
    category: "BotLab",
    description_cn: "为中小学生设计的编程教育机器人套件，包含多种传感器和执行器，支持图形化编程。",
    description_en: "A programming education robot kit designed for primary and secondary school students, including multiple sensors and actuators, supporting graphical programming.",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Educational%20robot%20kit%2C%20programmable%20parts%2C%203D%20printed&sign=4e218d930c2eb3c8bd204ee2dae702f5",
    author: "赵琳",
    authorLocation: "成都",
    date: "2023-09-15",
    likes: 234,
    comments: 56
  }
];

// Filter categories
const categories = ["All", "DreamRoom", "BotLab", "Creative"];

export default function Cases() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredCases, setFilteredCases] = useState(allCases);
  const [selectedCase, setSelectedCase] = useState<any>(null);
  
  // Filter cases based on selected category
  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredCases(allCases);
    } else {
      setFilteredCases(allCases.filter(item => item.category === selectedCategory));
    }
  }, [selectedCategory]);
  
  // Handle case selection
  const handleCaseSelect = (caseItem: any) => {
    setSelectedCase(caseItem);
  };
  
  // Handle close case detail
  const handleCloseDetail = () => {
    setSelectedCase(null);
  };
  
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="block">创意案例展示</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Creative Cases Showcase</span>
            </h1>
            <p className="text-xl text-secondary mb-8">
              <span className="block">探索PalX用户的精彩创作，获取灵感</span>
              <span className="block mt-2 text-sm text-tertiary">Explore the wonderful creations of PalX users and get inspired</span>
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
      
      {/* Filter Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full transition-colors ${
                    selectedCategory === category 
                      ? 'bg-brand-color text-black' 
                      : 'bg-gray-100 text-secondary hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Cases Grid Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCases.map((caseItem) => (
                <div 
                  key={caseItem.id} 
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handleCaseSelect(caseItem)}
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={caseItem.imageUrl} 
                      alt={caseItem.title_cn} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 bg-brand-color/10 text-brand-color rounded-full text-xs font-medium mb-3">
                      {caseItem.category}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{caseItem.title_cn}</h3>
                    <p className="text-sm text-tertiary mb-4">{caseItem.title_en}</p>
                    <p className="text-secondary text-sm line-clamp-2 mb-4">{caseItem.description_cn}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-2">
                          <i class="fa-solid fa-user text-gray-500"></i>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{caseItem.author}</p>
                          <p className="text-xs text-tertiary">{caseItem.authorLocation}</p>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <i class="fa-regular fa-heart mr-1"></i>
                        <span className="text-sm">{caseItem.likes}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Pagination (simplified) */}
            <div className="mt-12 flex justify-center">
              <div className="flex items-center space-x-2">
                <button className="px-4 py-2 rounded-lg border border-gray-300 text-secondary hover:bg-gray-50">
                  <i class="fa-solid fa-chevron-left"></i>
                </button>
                <button className="px-4 py-2 rounded-lg bg-brand-color text-black">1</button>
                <button className="px-4 py-2 rounded-lg border border-gray-300 text-secondary hover:bg-gray-50">2</button>
                <button className="px-4 py-2 rounded-lg border border-gray-300 text-secondary hover:bg-gray-50">3</button>
                <button className="px-4 py-2 rounded-lg border border-gray-300 text-secondary hover:bg-gray-50">
                  <i class="fa-solid fa-chevron-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="block">想创造自己的精彩案例？</span>
              <span className="block text-sm md:text-base text-tertiary font-normal mt-1">Want to create your own wonderful cases?</span>
            </h2>
            <p className="text-xl text-secondary mb-8">
              <span className="block">加入PalX，释放你的创造力，展示你的作品</span>
              <span className="block mt-2 text-sm text-tertiary">Join PalX, unleash your creativity, and showcase your works</span>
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
      
      {/* Case Detail Modal (hidden by default) */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex justify-between items-center p-4 border-b bg-white z-10">
              <h3 className="text-xl font-bold">{selectedCase.title_cn}</h3>
              <button 
                onClick={handleCloseDetail}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <i class="fa-solid fa-times"></i>
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <img 
                  src={selectedCase.imageUrl} 
                  alt={selectedCase.title_cn} 
                  className="w-full h-auto rounded-lg"
                />
              </div>
              
              <div className="mb-6">
                <div className="inline-block px-3 py-1 bg-brand-color/10 text-brand-color rounded-full text-xs font-medium mb-3">
                  {selectedCase.category}
                </div>
                <h2 className="text-2xl font-bold mb-2">{selectedCase.title_cn}</h2>
                <p className="text-sm text-tertiary mb-4">{selectedCase.title_en}</p>
                <p className="text-secondary mb-4">{selectedCase.description_cn}</p>
                <p className="text-sm text-tertiary mb-6">{selectedCase.description_en}</p>
              </div>
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                    <i class="fa-solid fa-user text-gray-500"></i>
                  </div>
                  <div>
                    <p className="font-medium">{selectedCase.author}</p>
                    <p className="text-sm text-tertiary">{selectedCase.authorLocation} · {selectedCase.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-gray-500">
                  <div className="flex items-center">
                    <i class="fa-regular fa-heart mr-1"></i>
                    <span>{selectedCase.likes}</span>
                  </div>
                  <div className="flex items-center">
                    <i class="fa-regular fa-comment mr-1"></i>
                    <span>{selectedCase.comments}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 mb-6">
                <button className="flex items-center px-4 py-2 rounded-lg bg-brand-color text-black hover:bg-brand-color-dark transition-colors">
                  <i class="fa-solid fa-clone mr-2"></i>
                  一键复现 / Recreate
                </button>
                <button className="flex items-center px-4 py-2 rounded-lg border border-gray-300 text-secondary hover:bg-gray-50 transition-colors">
                  <i class="fa-regular fa-heart mr-2"></i>
                  收藏 / Favorite
                </button>
                <button className="flex items-center px-4 py-2 rounded-lg border border-gray-300 text-secondary hover:bg-gray-50 transition-colors">
                  <i class="fa-solid fa-share-nodes mr-2"></i>
                  分享 / Share
                </button>
              </div>
              
              <div className="border-t pt-6">
                <h3 className="text-xl font-bold mb-4">相关案例 / Related Cases</h3>
                <div className="grid grid-cols-3 gap-4">
                  {allCases.filter(item => item.category === selectedCase.category && item.id !== selectedCase.id).slice(0, 3).map((item) => (
                    <div 
                      key={item.id} 
                      className="cursor-pointer"
                      onClick={() => {
                        setSelectedCase(item);
                      }}
                    >
                      <img 
                        src={item.imageUrl} 
                        alt={item.title_cn} 
                        className="w-full aspect-square object-cover rounded-lg mb-2"
                      />
                      <p className="text-sm font-medium line-clamp-1">{item.title_cn}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}