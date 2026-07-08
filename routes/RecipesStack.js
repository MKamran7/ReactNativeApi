import {createNativeStackNavigator} from "@react-navigation/native-stack";
import RecipeListScreen from "../screens/RecipeListScreen";
import {Pressable} from "react-native";
import RecipeDetailScreen from "../screens/RecipeDetailScreen";
import {StyleSheet, Text} from 'react-native';
import {RECIPES} from "../data/recipes";
import Categories from "../screens/Categories";


const Stack = createNativeStackNavigator()

export default function RecipesStack ()
{
    return (

            <Stack.Navigator

                initialRouteName='RecipeList'
                screenOptions={{

                    headerStyle: { backgroundColor: '#2023A' },
                    headerTintColor: '#61DAFB',
                    headerTitleStyle: { fontWeight: 'bold' }

                }}
            >


                <Stack.Screen

                    name='RecipeList'
                    component={RecipeListScreen}
                    options={({ route, navigation }) =>

                        ({

                            title: 'Что приготовить',

                            headerRight: () => {

                                const r = RECIPES[Math.floor(Math.random() * RECIPES.length)];

                                return (


                                    <Pressable onPress={() => navigation.push('RecipeDetail', {recipe: r})}>


                                        <Text style={styles.container}>Случайный рецепт</Text>


                                    </Pressable>


                                )
                            }

                        })

                    }

                />

                <Stack.Screen

                    name='Categories'
                    component={Categories}
                    options={({ route, navigation }) =>

                        ({

                            title: 'Что приготовить',

                            headerRight: () => {

                                const r = RECIPES[Math.floor(Math.random() * RECIPES.length)];

                                return (


                                    <Pressable onPress={() => navigation.push('RecipeDetail', {recipe: r})}>


                                        <Text style={styles.container}>Случайный рецепт</Text>


                                    </Pressable>


                                )
                            }

                        })

                    }

                />


                <Stack.Screen
                    name='RecipeDetail'
                    component={RecipeDetailScreen}
                    options={({ route, navigation }) =>{

                        return ({

                            title: route.params.recipe.name,
                            headerRight:
                                () => {

                                return(

                                <Pressable onPress={() => navigation.navigate('RecipeList')}>
                                    <Text>О нас</Text>
                                </Pressable>

                            )}

                        })

                    }}
                //options={{ title: 'Рецепт' }}
                />


            </Stack.Navigator>

    )

}


const styles = StyleSheet.create({

    container: {

        color: 'white'
    }


})