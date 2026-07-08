import { NavigationContainer } from '@react-navigation/native';

import FavoritesProvider from "./Context/FavoritesContext";

import {GestureHandlerRootView} from "react-native-gesture-handler";
import RootDrawer from "./routes/RootDrawer";
import {SQLiteProvider} from "expo-sqlite";
//
//
// export async function initDb(db){
//
//     await db.execAsync(`
//         CREATE TABLE IF NOT EXISTS notes(
//             id  INTEGER PRIMARY KEY AUTOINCREMENT,
//             recipeId TEXT NOT NULL,
//             text TEXT NOT NULL,
//             createdAt TEXT DEFAULT (datetime('now'))
//         );
//     `);
//
// }


export default function App() {




    return (

        // <SQLiteProvider databaseName = "recipes.db" onInit={initDb}>

<GestureHandlerRootView>

        <FavoritesProvider>
            <NavigationContainer>

         <RootDrawer/>

        </NavigationContainer>
        </FavoritesProvider>

    </GestureHandlerRootView>

    // </SQLiteProvider>


    );
}


