import "expo-router/entry";
import { Platform } from "react-native";

// ودجت أندرويد: يسجَّل معالج المهام عند بدء التطبيق (يعمل أيضًا حين يحدّث النظام الودجت في الخلفية).
if (Platform.OS === "android") {
  const { registerWidgetTaskHandler } = require("react-native-android-widget");
  const { widgetTaskHandler } = require("./widgets/widget-task-handler");
  registerWidgetTaskHandler(widgetTaskHandler);
}
