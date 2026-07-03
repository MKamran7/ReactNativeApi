import {Button, Pressable, Text, TextInput, View} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useEffect, useState} from "react";

const AboutScreen = () =>

{

   const[name, setName] = useState("")
    const [favorites, setFavorite] = useState([])
const [loading, setLoading] = useState(false)
   const addName = async (newName)=> {
   await AsyncStorage.setItem('nickname', newName);

}

const deleteName = async ()=>
{  setName('')
   await AsyncStorage.removeItem('nickname')}


useEffect(()=>{

      const loadName = async () => {
          try {
              const n = await AsyncStorage.getItem('nickname')
              setName(n)
              const raw = await AsyncStorage.getItem('favorites')
              const list = raw != null ? JSON.parse(raw) : []
              setFavorite(list)
          }
          catch(error){
              console.log('error')
          }


      }
      loadName();

},[])


useEffect(()=>


    {
            const load = async() =>
            {
                if (!loading) return AsyncStorage.setItem('favorites', JSON.stringify(favorites))
            }
            load()
    },
    [favorites, loading])



const addArr = async () => {

   const favorites = [52772, 52959]
   await AsyncStorage.setItem('favorites', JSON.stringify(favorites))

}



   return (
        <View>
         <TextInput value="{name}" onChangeText={setName}/>
         <Button title="Add" onPress={()=>addName(name)}/>
         <Button title="Delete" onPress={()=>addName(name)}/>
         <Button title="Add Array" onPress={addArr} />


         <Text>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin vitae vulputate nisi, sed pulvinar purus. Fusce vitae nibh quis velit iaculis scelerisque. Pellentesque molestie magna vel ipsum egestas euismod. Donec nec erat ac tellus semper maximus. Maecenas eget mauris et neque tristique feugiat et ut nisi. Nulla vulputate ante vitae ante venenatis pretium. Aenean vulputate placerat vestibulum. Etiam sed ex eu est luctus ullamcorper et ac urna. Sed dapibus urna non sapien hendrerit facilisis. Sed in metus nisl.</Text></View>


   )


}


export default AboutScreen