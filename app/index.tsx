import { Image, StyleSheet, Dimensions, Text,Button, Pressable } from "react-native";
//Text: display text on the screen
//View: cointainer
//Button: pressing compoments used for action
//Image: display images
//Scrollview: Similar to view nut allows scrollable
//Flatlist: similar to scrollview but more performance
//Touchable opacity: button but is deprecated
//Pressable: button with a hitslop(extend its reachable area without changing actual width and height)
// third party components. better styling and are customisable
//1. Curousels
//2. Better Image components which render loaders while fetching data
//Sometimes better to reinvent the wheel because libraries do get deprecated.

export default function Index() {
  
  return(
    <Image />
  )
 {/** return(
   <Pressable style={styles.button}>
    <Text style={{color:'white'}}>Submit</Text>
   </Pressable>

   
  ) */}
  
}
const styles = StyleSheet.create({
  view:{
    height:450,
    width: Dimensions.get('window').width/2,
    backgroundColor: 'yellow'
  },
  heading: {
    fontSize: 36,
    fontWeight: 'bold'
  },
  span:{
    color:'red'
  },
  button: {
    backgroundColor:'rgb(50, 60, 100)',
    borderRadius:16,
    padding: 20,
    justifyContent:'center',
    alignItems:'center'
  }
});
