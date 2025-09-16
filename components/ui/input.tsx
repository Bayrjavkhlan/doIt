import { ThemedView } from "@/components/themed-view";
import { useColor } from "@/hooks/use-theme-color";
import React, { useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  StyleProp,
  TextInput,
  TextInputProps,
  TextStyle,
} from "react-native";
import { IconSymbol } from "./icon-symbol";

interface InputProps extends Omit<TextInputProps, "style"> {
  title: string;
  backgroundColor?: string;
  className?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  hasError?: boolean;
  noBackgroundColor?: boolean;
  rightIcon?: string;
  onRightIconPress?: () => void;
  multiline?: boolean;
  textInputStyle?: StyleProp<TextStyle>;
}

export const Input: React.FC<InputProps> = ({
  className,
  title,
  backgroundColor,
  value,
  onChangeText,
  hasError,
  noBackgroundColor,
  rightIcon,
  onRightIconPress,
  multiline = false,
  textInputStyle,
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const labelAnim = useState(new Animated.Value(value ? 1 : 0))[0];

  const contentBackground = useColor("contentBackground");
  const textColor = useColor("text");
  const titleColor = useColor("title");
  const redColor = useColor("red");

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(labelAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
      easing: Easing.out(Easing.ease),
    }).start();
  };

  const handleBlur = () => {
    if (value === "") {
      setIsFocused(false);
      Animated.timing(labelAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
        easing: Easing.out(Easing.ease),
      }).start();
    }
  };

  const labelStyle = {
    position: "absolute" as const,
    left: 10,
    top: labelAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [multiline ? 20 : 18, -8],
    }),
    fontSize: labelAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 14],
    }),
    color: isFocused ? titleColor : "#aaa",
    paddingHorizontal: 4,
    paddingVertical: 0,
    marginVertical: 0,
    backgroundColor: noBackgroundColor
      ? "undefined"
      : backgroundColor || contentBackground,
    textColor: "#fff",
    zIndex: 2,
  };

  return (
    <ThemedView className="flex-1 justify-center">
      <ThemedView>
        <Animated.Text style={labelStyle}>{title}</Animated.Text>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          multiline={multiline}
          style={[
            {
              width: "100%",
              paddingTop: 20,
              paddingHorizontal: 8,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: hasError ? redColor : contentBackground,
              color: textColor,
              fontSize: 16,
              marginBottom: 16,
            },
            textInputStyle,
          ]}
          {...textInputProps}
        />
        {rightIcon && (
          <Pressable
            onPress={onRightIconPress}
            style={{
              position: "absolute",
              right: 12,
              top: 16,
            }}
            hitSlop={10}
          >
            <IconSymbol name={rightIcon as any} size={24} color={redColor} />
          </Pressable>
        )}
      </ThemedView>
    </ThemedView>
  );
};
