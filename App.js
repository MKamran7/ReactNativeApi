import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import FavoritesProvider from "./Context/FavoritesContext";
import Tabs from "./routes/Tabs";
import {GestureHandlerRootView} from "react-native-gesture-handler";

const Stack = createNativeStackNavigator()

export default function App() {




    return (
<GestureHandlerRootView>

        <FavoritesProvider>
            <NavigationContainer>

         <Tabs/>

        </NavigationContainer>
        </FavoritesProvider>

    </GestureHandlerRootView>


    );
}


