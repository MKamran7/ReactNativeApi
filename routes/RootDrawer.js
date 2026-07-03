import {createDrawerNavigator} from '@react-navigation/drawer'
import Tabs from "./Tabs";
import AboutScreen from "../screens/AboutScreen";

const Drawer = createDrawerNavigator()

const RootDrawer =()=>{

return(

    <Drawer.Navigator>
        <Drawer.Screen name='Main' component={Tabs} options = {{headerShown: false}}/>

        <Drawer.Screen name= 'About' component={AboutScreen}/>
    </Drawer.Navigator>


)

}

export default RootDrawer