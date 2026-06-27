import {FlatList, Text, View} from "react-native";
import {useNavigation} from "@react-navigation/native";

import FavoritesContext, {useFavorites} from "../Context/FavoritesContext";
import {RECIPES} from "../data/recipes";
import RecipeCard from "../components/RecipeCard";
import PressableCard from "../components/PressableCard";

const FavoritesScreen = () => {

     const{favorites} = useFavorites()
    const navigation = useNavigation();
    const list = RECIPES.filter(r=> favorites.includes(r.id))


return (


   <FlatList

       data = {list}
       keyExtractor={(item) => item.id}
       componentContainerStyle = {{padding: 6, gap: 20}}
       renderItem={({item}) =>

              <RecipeCard recipe={item} />}
       listEmptyComponent = {(<Text> Пока пусто </Text>)}

   />


)
}

export default FavoritesScreen