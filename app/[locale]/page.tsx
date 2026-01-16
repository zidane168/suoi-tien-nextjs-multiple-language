
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import Image from 'next/image';
import MyButton from '@/components/common/MyButton';
import { DynamicIcon } from 'lucide-react/dynamic';
import { CalendarDays } from 'lucide-react';

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  // Giải nén locale từ params
  const { locale } = await params;
  setRequestLocale(locale);

  // Khai báo namespace 'HomePage' (phải khớp với key trong file JSON) 
  const menu = await getTranslations('Menu');

  return (
    <div className="container flex flex-col mx-auto">
      <section className="container flex justify-between p-4 mx-auto mt-2 bg-blue-400 rounded-full">
        <div className="uppercase">
          <Link href="/"> {menu('home')} </Link>
        </div>
        <div className="uppercase">
          <Link href="introduce"> {menu('introduce')}  </Link>
        </div>
        <div className="uppercase">
          <Link href="special"> {menu('special')}   </Link>
        </div>
        <div className="uppercase">
          <Link href="game">{menu('game')} </Link> </div>
        <div className="uppercase">
          <Link href="service"> {menu('service')} </Link> </div>
        <div className="uppercase">
          <Link href="price">{menu('price')} </Link></div>
        <div className="uppercase">
          <Link href="news"> {menu('news')} </Link></div>
        <div className="uppercase">
          <Link href="news"> {menu('recruit')} </Link> </div>
      </section>

      <div className='mt-2'>
        <Image src="/images/kv-tet-nguyen-dan-resize-banner-web.jpg"
          width={1920}
          height={1080}
          className="w-full"
          priority
          alt="Main background" />
      </div>

      <div className='mt-2'>
        <div className="flex gap-4 p-2 mx-auto rounded-md shadow-lg py-10">
          <div className="w-[50%]   not-visited: text-justify">

            <div className='uppercase text-3xl font-bold text-red-600'> SUOI TIEN THEME PARK </div>

            <div> Khu Du lịch Văn hóa Suối Tiên - Một trung tâm vui chơi giải trí kết hợp đa dạng những giá trị truyền thống và hiện đại;
              nổi tiếng với các công trình Văn hóa - lịch sử - Tâm linh lâu đời và ngày càng phát triển các công trình mới phù hợp với xu hướng
              du lịch xanh trải nghiệm. Suối Tiên – Miền đất Tứ Linh bốn mùa Lễ hội cùng những sự kiện văn hóa nghệ thuật đặc sắc hứa hẹn sẽ mang
              đến cho quý du khách một chuyến tham quan đáng nhớ và vô cùng thú vị. Đến với Suối Tiên, du khách thỏa thích trải nghiệm đa dạng những
              công trình mới lạ, hoạt động du lịch hấp dẫn và hàng loạt chương trình biểu diễn nghệ thuật: Suối Tiên Farm, Farm Cừu, Giang Sơn Bách Thú,
              Biển Tiên Đồng - Ngọc Nữ, Thủy Cung, Lâu Đài Tuyết, Lâu Đài Phép Thuật, Phụng Hoàng Tiên, sân khấu hóa Sơn Tinh - Thủy Tinh.
            </div>

            <div className='text-center mt-2'>
              <MyButton isActive={true}  >
                <Link href="/introduce"> Xem Thêm </Link>
              </MyButton>
            </div>
          </div>

          <div className='w-[50%]  '>
            <Image src="/images/thien-duong-giai-tri.jpg" width={1920} height={1080} className='object-fill w-full h-auto' alt="thien duong giai tri" />
          </div>
        </div>

        {/* next section */}
        <div className='p-2 rounded-md shadow-lg mt-4'>
          <div className='mt-2'>
            <div className='text-4xl font-bold text-red-600 uppercase text-center'> Ưu đãi và sự kiện </div>
          </div>

          <div className='mt-2 flex gap-4'>
            <div className='w-[33%] hover:cursor-pointer hover:scale-[1.1] shadow-2xl rounded-md p-2'>
              <div>
                <Image src="/images/uu-dai-su-kien-1.jpg" width={1920} height={1080} className='w-full h-[200] md:h-full object-fill' alt="uu dai su kien" />
              </div>
              <div className='text-xl bold uppercase text-blue-600 mt-2'>     Trẩy hội nghìn nét Việt cùng với ngàn thư pháp    </div>
              <div className='flex gap-4'>
                <CalendarDays />
                <i> 19/01/2026 </i>
              </div>
            </div>
            <div className='w-[34%] hover:cursor-pointer hover:scale-[1.1] shadow-2xl rounded-md p-2'>

              <div> <Image src="/images/uu-dai-su-kien-2.jpg" width={1920} height={1080} className='w-full h-[200] md:h-full object-fill' alt="uu dai su kien" />
              </div>
              <div className='text-xl bold uppercase text-blue-600 mt-2'>   Đón chào khách du lịch đển Suối Tiên    </div>
              <div className='flex gap-4'>
                <CalendarDays />
                <i> 20/12/2026 </i>
              </div>

            </div>
            <div className='w-[33%] hover:cursor-pointer hover:scale-[1.1] shadow-2xl rounded-md p-2'>
              <div ><Image src="/images/uu-dai-su-kien-1.jpg" width={1920} height={1080} className='w-full h-[200] md:h-full object-fill' alt="uu dai su kien" />
              </div>
              <div className='text-xl bold uppercase text-blue-600 mt-2'>    Hơn 1000 Thư pháp triển lãm   </div>
              <div className='flex gap-4'>
                <CalendarDays />
                <i> 19/12/2025 </i>
              </div>

            </div>
          </div>
        </div>

        {/* Thư Viên , hình ảnh, video */}
        <div className='p-2 mt-8'>
          <div className='text-center'>
            <div className='bold text-2xl text-blue-600'> Thư Viện </div>
            <div className='flex gap-8 text-center    mx-auto justify-center'>
              <div> Hình ảnh </div>
              <div> Video  </div>
            </div>

            <div> 
            </div>
          </div>

          
        </div>

      </div>
    </div>
  );
}