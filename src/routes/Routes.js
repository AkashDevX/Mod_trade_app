'use strict';

import { Image, StatusBar, TouchableOpacity, View } from 'react-native';
import React, { Component } from 'react';

import AI_Feedback from '../screens/AI_Feedback';
import AdvDiscon from '../screens/AdvDiscon';
import AdvEdit from '../screens/AdvEdit';
import AdvExtend from '../screens/AdvExtend';
import Book_AI from '../screens/Book_AI';
import BuyAdCattle from '../screens/BuyAd/BuyAdCattle';
import BuyAdEqupment from '../screens/BuyAd/BuyAdEqupment';
import BuyAdFodder from '../screens/BuyAd/BuyAdFodder';
import BuyAdSilage from '../screens/BuyAd/BuyAdSilage';
import COLOR from '../styles/Color';
import CustomSlideBar from './CustomSlideBar';
import FullAdView from '../screens/FullAdView';
import I18n from 'react-native-i18n';
import Login from '../screens/Login';
import MainScreen from '../screens/MainScreen';
import MyAI from '../screens/MyAI';
import MyAIFullView from '../screens/MyAIFullView';
import MyAd from '../screens/MyAd';
import MyProfile from '../screens/MyProfile';
import PD_Check from '../screens/PD_Check';
import Register from '../screens/Register';
import SaleAdCattle from '../screens/SaleAd/SaleAdCattle';
import SaleAdEqupment from '../screens/SaleAd/SaleAdEqupment';
import SaleAdFodder from '../screens/SaleAd/SaleAdFodder';
import SaleAdSilage from '../screens/SaleAd/SaleAdSilage';
import Screen1 from '../screens/Screen1';
import Screen2 from '../screens/Screen2';
import Search_AI from '../screens/Search_AI';
import SplashScreen from '../screens/SplashScreen';
import Translation from '../screens/Translation';
import { createAppContainer } from 'react-navigation';
import { createDrawerNavigator } from 'react-navigation-drawer';
import { createStackNavigator } from 'react-navigation-stack';
import ForgotPassword from '../screens/ForgotPassword';
import OTP from '../screens/OTP';
import ResetPassword from '../screens/ResetPassword'
import About from '../screens/About';
import MapMarker from '../screens/MapMarker';
import EditProfile from '../screens/EditProfile';

global.currentScreenIndex = 0;

class NavigationDrawerStructure extends Component {
  //Structure for the navigatin Drawer
  toggleDrawer = () => {
    //Props to open/close the drawer
    console.log(" drawer ");
    this.props.navigationProps.toggleDrawer();
  };
  render() {
    return (

      <View style={{ flexDirection: 'row' }}>
        <StatusBar
          backgroundColor={COLOR.STATUSBAR}
          barStyle="light-content"
        />
        <TouchableOpacity onPress={this.toggleDrawer.bind(this)}>
          {/*Donute Button Image */}
          <Image
            source={require('../assets/drawer.png')}
            style={{ width: 25, height: 25, marginLeft: 10 }}
          />
        </TouchableOpacity>
      </View>
    );
  }
}

// class LogoTitle extends React.Component {
//   render() {
//     return (
//       // <Image
//       //   source={require('./spiro.png')}
//       //   style={{ width: 30, height: 30 }}
//       // />
//       <Text>{I18n.t(this.props.titleNew)}</Text>
//     );
//   }
// }


const FirstActivity_StackNavigator = createStackNavigator({
  //All the screen from the MainScreen will be indexed here
  Splash: {
    screen: SplashScreen,
    navigationOptions: {
      header: null,
    }
  },
  MainScreen: {
    screen: MainScreen,
    navigationOptions: ({ navigation }) => ({
      // title: (<Text>{I18n.t("search_adv")}</Text>),
      // title: I18n.t("search_adv"),
      title: navigation.state.params ? I18n.t(this.props.navigation.state.params.title) : I18n.t("search_adv"),
      // title: navigation.state.params ? I18n.t(navigation.state.params.otherParam) : I18n.t("search_adv"),
      // headerTitle: <LogoTitle titleNew={"search_adv"}/>,
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  FullAdView: {
    screen: FullAdView,
    navigationOptions: ({ navigation }) => ({
      // title: 'Advertisements',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  Register: {
    screen: Register,
    navigationOptions: ({ navigation }) => ({
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  Login: {
    screen: Login,
    navigationOptions: ({ navigation }) => ({
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  ForgotPassword : {
    screen:ForgotPassword,
    navigationOptions :({navigation})=> ({
      headerStyle :{
        backgroundColor:COLOR.PRIMARY,
      },
      headerTintColor:COLOR.WHITE,
      headerTitleStyle :{
        fontSize:16,
      }
    }),
  },
  OTP :{
    screen:OTP,
    navigationOptions :({navigation})=> ({
      headerStyle :{
        backgroundColor:COLOR.PRIMARY,
      },
      headerTintColor:COLOR.WHITE,
      headerTitleStyle :{
        fontSize:16,
      }
    }),
  },
  ResetPassword :{
    screen:ResetPassword,
    navigationOptions :({navigation})=> ({
      headerStyle :{
        backgroundColor:COLOR.PRIMARY,
      },
      headerTintColor:COLOR.WHITE,
      headerTitleStyle :{
        fontSize:16,
      }
    }),
  },
  MyProfile: {
    screen: MyProfile,
    navigationOptions: ({ navigation }) => ({
      title: 'My Profile',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      // headerRight: <Translation navigationProps={navigation} />,
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  EditProfile: {
    screen: EditProfile,
    navigationOptions: ({ navigation }) => ({
      title: 'Edit Profile',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      // headerRight: <Translation navigationProps={navigation} />,
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  Screen1: {
    screen: Screen1,
    navigationOptions: ({ navigation }) => ({
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  MapMarker: {
    screen: MapMarker,
    navigationOptions: ({ navigation }) => ({
      title: 'Location',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      // headerRight: <Translation navigationProps={navigation} />,
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },

  About: {
    screen: About,
    navigationOptions: ({ navigation }) => ({
      title: 'About Us',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      // headerRight: <Translation navigationProps={navigation} />,
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  Screen2: {
    screen: Screen2,
    navigationOptions: ({ navigation }) => ({
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
    }),
  },
});

//Sale Ad Cattle
const SaleAdCattle_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  SaleAdCattle: {
    screen: SaleAdCattle,
    navigationOptions: ({ navigation }) => ({
      // title: "Sale Ads Cattle",
      // title: navigation.state.params ? I18n.t(this.props.navigation.state.params.title) : I18n.t("s_cattle"),
      title: I18n.t("s_cattle"),
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    })
  }
});

//Sale Ad Equpment
const SaleAdEqupment_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  SaleAdEqupment: {
    screen: SaleAdEqupment,
    navigationOptions: ({ navigation }) => ({
      title: I18n.t("s_equpment"),
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
});
//Sale Ad Silage
const SaleAdSilage_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  SaleAdSilage: {
    screen: SaleAdSilage,
    navigationOptions: ({ navigation }) => ({
      title: I18n.t("s_silage"),
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
});

//Sale Ad Fodder
const SaleAdFodder_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  SaleAdFodder: {
    screen: SaleAdFodder,
    navigationOptions: ({ navigation }) => ({
      title: I18n.t("s_fodder"),
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
});

//BuyAdCattle
const BuyAdCattle_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  BuyAdCattle: {
    screen: BuyAdCattle,
    navigationOptions: ({ navigation }) => ({
      title: I18n.t("b_cattle"),
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
});

//BuyAdEqupment
const BuyAdEqupment_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  BuyAdEqupment: {
    screen: BuyAdEqupment,
    navigationOptions: ({ navigation }) => ({
      title: I18n.t("b_equpment"),
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
});

//BuyAdSilage
const BuyAdSilage_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  BuyAdSilage: {
    screen: BuyAdSilage,
    navigationOptions: ({ navigation }) => ({
      title: I18n.t("p_silage"),
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
});

//BuyAdFodder
const BuyAdFodder_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  BuyAdFodder: {
    screen: BuyAdFodder,
    navigationOptions: ({ navigation }) => ({
      title: I18n.t("s_fodder"),
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
});


//My Ad
const MyAd_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  MyAd: {
    screen: MyAd,
    navigationOptions: ({ navigation }) => ({

      // title: I18n.t(""),
      // title: `${I18n.t("my_adv")}`,
      // headerTitle: <Text>{I18n.t("my_adv")}</Text>,
      title: navigation.state.params ? I18n.t(this.props.navigation.state.params.title) : I18n.t("my_adv"),
      // title: navigation.getParam('otherParam', 'A Nested Details Screen'),
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  AdvExtend: {
    screen: AdvExtend,
    navigationOptions: ({ navigation }) => ({
      // title: 'Extend Ads',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
    }),
  },
  AdvDiscon: {
    screen: AdvDiscon,
    navigationOptions: ({ navigation }) => ({
      // title: 'Discontinue Ads',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  AdvEdit: {
    screen: AdvEdit,
    navigationOptions: ({ navigation }) => ({
      // title: 'Extend Ads',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
});

//Search AI
const Search_AI_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  Search_AI: {
    screen: Search_AI,
    navigationOptions: ({ navigation }) => ({
      title: "Search AI",
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    })
  },
  Book_AI: {
    screen: Book_AI,
    navigationOptions: ({ navigation }) => ({
      // title: 'Book AI',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },

});

//My AI
const MyAI_StackNavigator = createStackNavigator({
  //All the screen from the Screen2 will be indexed here
  MyAI: {
    screen: MyAI,
    navigationOptions: ({ navigation }) => ({
      title: "My AI Bookings",
      headerLeft: <NavigationDrawerStructure navigationProps={navigation} />,
      // // headerRight: <Translation navigationProps={navigation} />,
      headerStyle: {
        backgroundColor: COLOR.PRIMARY
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    })
  },
  MyAIFullView: {
    screen: MyAIFullView,
    navigationOptions: ({ navigation }) => ({
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  AI_Feedback: {
    screen: AI_Feedback,
    navigationOptions: ({ navigation }) => ({
      // title: 'AI Feedback',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },
  PD_Check: {
    screen: PD_Check,
    navigationOptions: ({ navigation }) => ({
      // title: 'PD Check',
      headerStyle: {
        backgroundColor: COLOR.PRIMARY,
      },
      headerTintColor: COLOR.WHITE,
      headerTitleStyle: {
        fontSize: 16,
      },
    }),
  },

});

const DrawerNavigator = createDrawerNavigator(
  {
    //Drawer Optons and indexing
    Main: {
      screen: FirstActivity_StackNavigator,
      navigationOptions: {
        drawerLabel: "Search Advertisements"
      }
    },
    S_Ad_Ca: {
      screen: SaleAdCattle_StackNavigator,
      navigationOptions: {
        drawerLabel: "Sale Ads Cattle"
      }
    },
    S_Ad_Eq: {
      screen: SaleAdEqupment_StackNavigator,
      navigationOptions: {
        drawerLabel: "Sale Ads Equpment"
      }
    },
    S_Ad_Si: {
      screen: SaleAdSilage_StackNavigator,
      navigationOptions: {
        drawerLabel: "Sale Ads Silage"
      }
    },
    S_Ad_Fo: {
      screen: SaleAdFodder_StackNavigator,
      navigationOptions: {
        drawerLabel: "Sale Ads Fodder"
      }
    },
    B_Ad_Ca: {
      screen: BuyAdCattle_StackNavigator,
      navigationOptions: {
        drawerLabel: "Purchase Ads Cattle"
      }
    },
    B_Ad_Eq: {
      screen: BuyAdEqupment_StackNavigator,
      navigationOptions: {
        drawerLabel: "Purchase Ads Equpment"
      }
    },
    B_Ad_Si: {
      screen: BuyAdSilage_StackNavigator,
      navigationOptions: {
        drawerLabel: "Purchase Ads Silage"
      }
    },
    B_Ad_Fo: {
      screen: BuyAdFodder_StackNavigator,
      navigationOptions: {
        drawerLabel: "Purchase Ads Fodder"
      }
    },
    my_ad: {
      screen: MyAd_StackNavigator,
      navigationOptions: {
        drawerLabel: "My Ads"
      }
    },
    sear_ai: {
      screen: Search_AI_StackNavigator,
      navigationOptions: {
        drawerLabel: "Search AI"
      }
    },
    my_ai: {
      screen: MyAI_StackNavigator,
      navigationOptions: {
        drawerLabel: "My Booking AI"
      }
    }
  },

  {
    contentComponent: CustomSlideBar
    //Sidebar width
    // drawerWidth: Dimensions.get('window').width - 450,
  }
  // {
  //   // Default config for all screens
  //   headerMode: 'none',
  //   title: 'Main',
  //   initialRouteName: 'B_Ad_Ca',
  //   //transitionConfig: noTransitionConfig
  // }
);

class Hidden extends React.Component {
  render() {
    return null;
  }
}

export default createAppContainer(DrawerNavigator);