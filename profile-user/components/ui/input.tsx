import * as React from 'react';
import { TextInput, type TextInputProps, View } from 'react-native';
import { cn } from '~/lib/utils';

type InputProps = TextInputProps & {
  ref?: React.RefObject<TextInput>;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
  placeholderClassName?: string;
};

function Input({
  className,
  placeholderClassName,
  containerClassName,
  leftIcon,
  rightIcon,
  ...props
}: InputProps) {
  return (
    <View className={cn(
      'relative flex-row items-center',
      containerClassName
    )}>
      {leftIcon && (
        <View className="absolute left-3 z-10 flex items-center justify-center">
          {leftIcon}
        </View>
      )}
      
      <TextInput
        className={cn(
          'web:flex h-10 native:h-12 web:w-full rounded-md border border-input bg-background px-3 web:py-2 text-base lg:text-sm native:text-lg native:leading-[1.25] web:ring-offset-background file:border-0 file:bg-transparent file:font-medium web:focus-visible:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2',
          leftIcon && 'pl-10',
          rightIcon && 'pr-10',
          props.editable === false && 'opacity-50 web:cursor-not-allowed',
          className
        )}
        placeholderClassName={cn('text-muted-foreground', placeholderClassName)}
        {...props}
      />
      
      {rightIcon && (
        <View className="absolute right-3 z-10 flex items-center justify-center">
          {rightIcon}
        </View>
      )}
    </View>
  );
}

export { Input };
export type { InputProps };
