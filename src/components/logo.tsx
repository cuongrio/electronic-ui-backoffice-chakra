import { AspectRatio } from '@chakra-ui/react';
import Image from 'next/image';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  iconOnly?: boolean;
}

export default function Logo({ iconOnly = false, ...props }: IconProps) {
  return (
    <AspectRatio maxW="120px" ratio={120 / 28}>
      <Image src="/logo/asus.png" width={120} alt="logo" height={28} />
    </AspectRatio>
  );
}
