import {useEffect, useState} from "react";
import {
    FlatList,
    TextInput,
    useWindowDimensions,
    View,
    StyleSheet,
    Text,
    ActivityIndicator
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import RecipeCard from "../components/RecipeCard";
import PressableCard from "../components/PressableCard";
import {RECIPES} from "../data/recipes";
import {load, save} from "../utilis/storage";
import CategoryCard from "../components/RecipeCard/index1";

const Categories = () => {
    const navigation = useNavigation()
    const [quary1, setQuary1] = useState('')
    const { width, height } = useWindowDimensions()
    const numColumns = width > height ? 3 : 2
    // const filtered = RECIPES.filter((item) => item.name.toLowerCase().includes(quary.toLowerCase()))
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const GetCategories = async () => {


        try {
            setLoading(true)
            setError(null)
            const res = await fetch(`https://themealdb.com/api/json/v1/1/categories.php`)
            const json = await res.json();
            const mapped1 = json.categories.map(m=>({

                id: m.idCategory,
                name: m.strCategory,
                thumb: m.strCategoryThumb,


            }))

            setCategories(mapped1)
        }

        catch(err){
            setError('Не удалось загрузить рецепт')

            console.log(err)
        }

        finally {
            setLoading(false)

        }



    }


    useEffect(() => {
        GetCategories()
    },[quary1])


    return (
        <View style={styles.screen}>
            <TextInput
                value={quary1}
                onChangeText={setQuary1}
                placeholder="Поиск рецепта..."
                placeholderTextColor={'#94a3b8'}
                style={styles.search}
            />
            {loading? ( <ActivityIndicator size={'large'} color='white'/>) : error? ( <Text style={{textAlign: 'center', marginTop: 40}}>{error}</Text>)
                : <FlatList
                    data={categories}
                    key={numColumns}
                    numColumns={numColumns}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 6 }}
                    renderItem={({ item }) =>
                        <PressableCard
                            onPress={async () => {
                                const recent = await load ('recent', [])
                                const next = [item, ...recent].slice(0,5)
                                await save('recent', next)
                                navigation.navigate('RecipeDetail', { recipe: item }) }}
                            style={{ flex: 1 / numColumns, padding: 6 }}
                        >
                            <CategoryCard category={item} />
                        </PressableCard>
                    }
                    ListEmptyComponent={<Text style={styles.empty}>Ничего не найдено</Text>}
                />}
        </View>
    )
}

const styles = StyleSheet.create({
    screen: { flex: 1, paddingTop: 20, paddingHorizontal: 8, backgroundColor: '#F4F7FA' },
    search: {
        backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12,
        fontSize: 16, marginHorizontal: 6, marginBottom: 8,
        borderWidth: 1, borderColor: '#e2e8f0'
    },
    empty: { textAlign: 'center', color: '#6478b', marginTop: 40 }
})

export default Categories
