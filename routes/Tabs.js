import {getFocusedRouteNameFromRoute} from "@react-navigation/native";
import RecipesStack from "./RecipesStack";
import FavoritesScreen from "../screens/FavoritesScreen";
import {Ionicons} from "@expo/vector-icons";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {useFavorites} from "../Context/FavoritesContext";
import Categories from "../screens/Categories";

const Tab = createBottomTabNavigator()

const Tabs = () => {

    const {favorites}  = useFavorites()

    return (

    <Tab.Navigator screenOptions={({route}) =>


        ({
            headerShown: true,
            tabBarActiveTintColor : 'black',
            tabBarInActiveTintColor : 'black',
            tabBarIcon : ({color, size, focused}) => {

                return (<Ionicons name={route.name === 'Recipes' ?
                    'restaurant' : (focused ? 'heart' : 'heart-outline')}
                                  size={size}
                                  color={color}
                />)

            }


        })}>

            <Tab.Screen name = 'Рецепты'  component={RecipesStack} options= {(route) =>
                ({
                    headerShown: true,
                        title: 'Рецепты',

                    tabBarStyle: {
                    display: getFocusedRouteNameFromRoute(route) === 'RecipeDetail' ? 'none' : 'flex'
                    }

                })}

            />

            <Tab.Screen name = 'Избранное' component={FavoritesScreen} option = {{headerShown: true, title: 'Избранное' }}/>

        <Tab.Screen name = 'Каталог' component={Categories} option = {(route) => ({ headerShown: false, title: 'Categories',

        //     tabBarStyle: {
        //     display: getFocusedRouteNameFromRoute(route) === 'RecipeDetail' || 'RecipeList' ? 'none' : 'flex'
        // }

        })}/>

        </Tab.Navigator>



    )



}

export default Tabs