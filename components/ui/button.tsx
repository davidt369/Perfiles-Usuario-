import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Pressable, View } from 'react-native';
import { TextClassContext } from '~/components/ui/text';
import { cn } from '~/lib/utils';

const buttonVariants = cva(
  'group flex items-center justify-center rounded-md',
  {
    variants: {
      variant: {
        default: 'bg-primary active:opacity-90',
        destructive: 'bg-destructive active:opacity-90',
        outline: 'border border-input bg-background active:bg-accent',
        secondary: 'bg-secondary active:opacity-80',
        ghost: 'active:bg-accent',
        link: '',
      },
      size: {
        default: 'px-4 py-2 native:px-5 native:py-3',
        sm: 'rounded-md px-3',
        lg: 'rounded-md px-8',
        icon: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const buttonTextVariants = cva(
  'text-sm native:text-base font-medium text-foreground',
  {
    variants: {
      variant: {
        default: 'text-primary-foreground',
        destructive: 'text-destructive-foreground',
        outline: 'group-active:text-accent-foreground',
        secondary: 'text-secondary-foreground group-active:text-secondary-foreground',
        ghost: 'group-active:text-accent-foreground',
        link: 'text-primary group-active:underline',
      },
      size: {
        default: '',
        sm: '',
        lg: 'native:text-lg',
        icon: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

type ButtonProps = React.ComponentProps<typeof Pressable> & 
  VariantProps<typeof buttonVariants> & {
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    iconSpacing?: number;
    style?: any;
  };

function Button({ 
  ref, 
  className, 
  variant, 
  size, 
  leftIcon, 
  rightIcon, 
  iconSpacing = 8, 
  children,
  style,
  ...props 
}: ButtonProps) {
  // Default heights for different sizes
  const getDefaultHeight = () => {
    switch (size) {
      case 'sm': return 36;
      case 'lg': return 44;
      case 'icon': return 40;
      default: return 40;
    }
  };

  // Default width for icon variant
  const getDefaultStyle = () => {
    const defaultStyle: any = { height: getDefaultHeight() };
    if (size === 'icon') {
      defaultStyle.width = 40;
    }
    return defaultStyle;
  };

  const content = (
    <View className="flex-row items-center justify-center">
      {leftIcon && (
        <View style={{ marginRight: iconSpacing }}>
          {leftIcon}
        </View>
      )}
      {typeof children === 'function' ? null : children}
      {rightIcon && (
        <View style={{ marginLeft: iconSpacing }}>
          {rightIcon}
        </View>
      )}
    </View>
  );

  return (
    <TextClassContext.Provider
      value={buttonTextVariants({ variant, size })}
    >
      <Pressable
        className={cn(
          props.disabled && 'opacity-50',
          buttonVariants({ variant, size, className })
        )}
        style={[getDefaultStyle(), style]}
        ref={ref}
        role='button'
        {...props}
      >
        {typeof children === 'function' 
          ? (state) => {
              // If children is a function, let it handle the state
              return typeof children === 'function' ? children(state) : content;
            }
          : content
        }
      </Pressable>
    </TextClassContext.Provider>
  );
}

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };
