import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {z} from 'zod';
import { useForm } from "react-hook-form";
import {zodResolver} from '@hookform/resolvers/zod';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/useAuthStore";
import { useNavigate } from "react-router";

const signInSchema = z.object({
  username: z.string().min(3, 'Tên đăng nhập phải có ít nhất 3 ký tự'),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự")
});

type SignInFormValues = z.infer<typeof signInSchema>

export function SignInForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { signIn } = useAuthStore();
  const navigate = useNavigate();
  const {register, handleSubmit, formState: {errors, isSubmitting}} = useForm<SignInFormValues>
  ({
    resolver: zodResolver(signInSchema)
  });

  const onSubmit = async (data: SignInFormValues) => {
    const {username, password} = data;
    await signIn(username, password);
    navigate('/');
  };


    return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 border-border">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-6">
            {/* {header - logo} */}
            <div className="flex flex-col gap-2 text-center items-center">
              <a href="/"
                className="mx-auto block w-fit text-center">
                <img
                  src="/logo.svg"
                  alt="Logo"
                />
              </a>
              <h1 className="text-2xl font-bold">Chào mừng bạn quay trở lại</h1>
              <p className="text-balance text-muted-foreground">
                Chào mừng bạn! Hãy đăng ký để bắt đầu sử dụng dịch vụ của chúng tôi.
              </p>

            </div>


            {/* {username} */}
              <div className="flex flex-col gap-3">
                <Label
                  htmlFor="userName" className="block text-sm">
                    Tên đăng nhập
                  </Label>
                  <Input
                    type="text"
                    id="userName"
                    placeholder="Tên đăng nhập của bạn"
                    {...register("username")}

                    />
                    {errors.username && (
                     <p className="text-destructive text-sm">{errors.username.message}</p>
                    ) }
              </div>

            {/* {mật khẩu} */}
              <div className="flex flex-col gap-3">
                <Label
                  htmlFor="password" className="block text-sm">
                    Mật khẩu
                  </Label>
                  <Input
                    type="password"
                    id="password"
                    placeholder="Tên đăng nhập của bạn"
                    {...register("password")}

                    />
                    {errors.password && (
                     <p className="text-destructive text-sm">{errors.password.message}</p>
                    ) }
              </div>
            {/* {button đăng ký} */}
              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
              >
                Đăng nhập
              </Button>
              <div className="text-center text-sm">
                Bạn đã có tài khoản?{" "}
                <a
                  href="/signin"
                  className="underline hover:text-primary"
                >
                  Đăng nhập
                </a>
              </div>
            </div>
          </form>
          <div className="bg-muted relative hidden md:block">
            <img
              src="/placeholder.png"
              alt="Image"
              className="absolute top-1/2 -translate-y-1/2 object-cover"
            />
          </div>
        </CardContent>
      </Card>
      <div className="text-xs text-balance px-6 text-center *:[a]:hover:text-primary text-muted-foreground *:[a]:underline *:[a]:underline-offset-4">
       Bằng cách tiếp tục, bạn đồng ý với <a href="#">Điều khoản dịch vụ</a> và{" "}
       <a href="#">Chính sách bảo mật</a> của chúng tôi.
      </div>
    </div>
  );
}
