import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator} from "@react-navigation/native-stack";
import Create from "./Create";
import Index from "."

const Stack = createNativeStackNavigator();

const Navigation = () => {

    return (
        
        <NavigationContainer>
            
            <Stack.Navigator initialRouteName ="Index">

                <Stack.Screen name ="Create" component={Create}/>
                <Stack.Screen name ="Index" component={Index}/>
                <Stack.Screen name="PostList" component={PostList} />

            </Stack.Navigator>

        </NavigationContainer>
    );
};

export default Navigation;