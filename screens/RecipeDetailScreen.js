
import {Button, Image, Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View} from "react-native"
import {useSQLiteContext}   from "expo-sqlite";
import { useRoute } from '@react-navigation/native';
import {useEffect, useState} from "react";

const RecipeDetailScreen = () => {

    // const db = useSQLiteContext();
    const [routes, setRoutes] = useState([]);
    const { recipe } = useRoute().params;
    const [full, setFull] = useState(null);
    const [textfull, setTextfull] = useState(false);
    const text = full?.strInstructions ?? ''
    // const [text, setText] = useState('');

    const getRecipe =  () => {


       // const addNotes = async () => {
       //  console.log(text, recipe);
       //     try{
       //      await db.runAsync (`INSERT INTO notes (recipeId, text) VALUES (?,?)`,
       //      recipe.id, text)
       //      loadNotes()}
       //
       //      catch(err){console.log(err)}
       //
       // }

        // export async function loadNotes(param ){
        //
        //    const rows = await db.getAllAsync
        //     (`SELECT * FROM notes WHERE recipeId = ? ORDER BY createdAt DESC`,
        //         recipe.id
        //     );
        //    setRoutes(rows);
        //     console.log(rows, 'rows')
        //
        //
        // }

        // useEffect( () => {loadNotes(); } , [loadNotes])

        // useEffect(() => {navigation.setOptions({title: recipe.name}); } , [recipe]);


        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipe.id}`)
            .then(r => r.json())
            .then(j => setFull(j.meals[0]))
            .catch((err) => {console.log(err)})

        }
    //
    // const share = ()=>{
    //     const share1 = Share.share({
    //         message: recipe.name})}

        const handleShare = async () => {

            const result = await Share.share({
                    message: recipe.name
            })
        }


        useEffect(() => {getRecipe() }, [recipe.id])

        const ingredients = []

        if(full)

        {
            for (let i = 1; i <=20; i++)
            {
                const ing = full['strIngredient' + i]
                const mea = full['strMeasure' + i]
                if(ing && ing.trim()) ingredients.push(`${ing} - ${mea}`)


            }
        }

        return (
            <ScrollView style={styles.screen}>

                <Image source={{ uri: recipe.thumb }} style={styles.image} />
                <Pressable onPress={()=> {handleShare()}
                }><Text>
                    share</Text></Pressable>
                <View style={styles.body}>

                    <Text style={styles.title}>{recipe.name}</Text>
                    <Text style={styles.meta}>{recipe.category} * {recipe.area}</Text>
                    <Text style={styles.section}>Ингредиенты</Text>
                    {ingredients.map(t =>{
                    return <Text key={t} style={styles.text}>{t}</Text>})}
                    <Text style={styles.section}>{text.slice(0, textfull ? text.length : 200)}
                        <Pressable onPress={()=> setTextfull(prev => !prev)}>
                            <Text>{!textfull ? 'Show more' : 'Hide'}</Text>
                        </Pressable></Text>
                </View>
                {/*<View>*/}
                {/*    <TextInput values = {text} onChangeText={setText}/>*/}
                {/*    /!*<Button title = 'Add' onpress ={addNotes}/>*!/*/}
                {/*    <View>{routes.map(item => <Text key = {item.id}>{item.text}</Text>)}</View>*/}

                {/*</View>*/}

            </ScrollView>
        )
    }



const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#fff' },
    image: { width: '100%', height: 240 },
    body: { padding: 16 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
    meta: { fontSize: 14, color: '#64748b', marginTop: 4 },
    section: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 6, color: '#1e293b' },
    text: { fontSize: 15, color: '#334155', lineHeight: 22 }
})

export default RecipeDetailScreen