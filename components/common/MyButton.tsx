import { cn } from '@/lib/utils';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  isActive?: boolean;
  className?: string; // Cho phép truyền thêm class từ ngoài vào
  children: React.ReactNode;
}

export default function MyButton({ variant = 'primary', isActive, className, children }: ButtonProps) {
  return (
    <button className={cn(
        // 1. Các class mặc định (Base styles)
        "px-6 py-2 rounded-full font-bold transition-all duration-300 hover:cursor-pointer" ,
        
        // 2. Thay đổi class theo điều kiện (Conditional styles)
        {
          "bg-blue-400 text-white hover:bg-blue-600": variant === 'primary',
          "bg-gray-200 text-gray-800": variant === 'secondary',
          "bg-red-500 text-white": variant === 'danger',
          "ring-4 ring-yellow-400": isActive === true, // Hiện viền vàng nếu đang active
        },

        // 3. Class tùy biến truyền từ bên ngoài vào
        className
      )}
    >
      {children}
    </button>
  );
}