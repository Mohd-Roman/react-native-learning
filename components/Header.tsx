import { createHomeStyles } from '@/assets/images/styles/home.style'
import { api } from '@/convex/_generated/api'
import { useTheme } from '@/hooks/useTheme'
import { Ionicons } from '@expo/vector-icons'
import { useQuery } from 'convex/react'
import { LinearGradient } from 'expo-linear-gradient'
import { View, Text} from 'react-native'


const Header = () => {
  const {colors} = useTheme();
  const homeStyle = createHomeStyles(colors)
  const todos = useQuery(api.todos.getTodos)

  const competedCount = todos? todos.filter((todo) => todo.isCompleted).length : 0;
  const totalCount = todos ? todos.length : 0;

  const progressPercentage = totalCount > 0 ? (competedCount/ totalCount)* 100: 0;
  return(
    <View style={homeStyle.header}>
      <View style={ homeStyle.titleContainer}>
        <LinearGradient colors={colors.gradients.primary} style={homeStyle.iconContainer}>
          <Ionicons name='flash-outline' size={28} color={"#fff"} /> 
        </LinearGradient>
        <View style={ homeStyle.titleTextContainer}>
          <Text style={homeStyle.title}>Today&apos;s Tasks 👀 </Text>
          <Text style={homeStyle.subtitle}>
            {competedCount} of {totalCount} completed
          </Text>
        </View>
      </View>


        <View style={homeStyle.progressContainer}>
          <View style={homeStyle.progressBarContainer}>
            <View style={homeStyle.progressBar}>
              <LinearGradient 
              colors={colors.gradients.success}
              style={[homeStyle.progressFill, {width : `${progressPercentage}%`}]} 
              />
            </View>
            <Text style={homeStyle.progressText}>{Math.round(progressPercentage)}%</Text>
          </View>
        </View>
    </View>
  )
}
export default Header