//This is an example code for NavigationDrawer//

import {
  ActivityIndicator,
  BackHandler,
  Dimensions,
  Image,
  Linking,
  Modal,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  YellowBox
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import React, { Component } from 'react';

import I18n from 'react-native-i18n';
import ImageViewer from 'react-native-image-zoom-viewer';
import Loader from './Loader';
import NumberFormat from "react-number-format";
import call from "react-native-phone-call";
import { localstor } from './LocalStore';
import styles from '../styles/Styles';
import ImageView from 'react-native-image-view';

//import react in our code.

// import all basic components











const { width, height } = Dimensions.get("window");
const ASPECT_RATIO = width / height;
// const pinColor = "wheat";


export default class FullAdView extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Token: null,
      isLogin: false,
      isLoading: true,
      uniqueValue: 0,
      activeTab: 0,
      imageIndex: 0,
      isImageViewVisible: false,
      img_view: [],
      images: [
        {
          source: {
            uri:
              "https://cdn.pixabay.com/photo/2017/08/17/10/47/paris-2650808_960_720.jpg"
          },
          //  title: "Paris",
          //  width: 806,
          //  height: 720
        },
        {
          source: {
            uri:
              "https://images.fineartamerica.com/images/artworkimages/mediumlarge/1/1-forest-in-fog-russian-nature-forest-mist-dmitry-ilyshev.jpg"
          },
          //  title: "Switzerland"
        },

        {
          source: {
            uri:
              "https://i.pinimg.com/564x/a5/1b/63/a51b63c13c7c41fa333b302fc7938f06.jpg"
          },
          //  title: "USA",
          //  width: 400,
          //  height: 800
        },
        {
          source: {
            uri:
              "https://guidetoiceland.imgix.net/4935/x/0/top-10-beautiful-waterfalls-of-iceland-8?auto=compress%2Cformat&ch=Width%2CDPR&dpr=1&ixlib=php-2.1.1&w=883&s=1fb8e5e1906e1d18fc6b08108a9dde8d"
          },
          //  title: "Iceland",
          //  width: 880,
          //  height: 590
        }
      ]
    };

    YellowBox.ignoreWarnings([
      "Warning: componentWillMount is deprecated",
      "Warning: componentWillReceiveProps is deprecated"
    ]);
  }

  //  renderFooter({title}) {

  //    return (
  //      <View style={styles.footer}>
  //        <Text style={styles.footerText}>{title}</Text>
  //        {/* <TouchableOpacity
  //          style={styles.footerButton}
  //          onPress={() => {
  //            const imageLikes = likes[title] + 1;
  //            this.setState({
  //              likes: { ...likes, [title]: imageLikes }
  //            });
  //          }}
  //        > */}
  //          <Text style={styles.footerText}>♥</Text>
  //          <Text style={[styles.footerText, { marginLeft: 7 }]}>
  //            {title}
  //          </Text>
  //        {/* </TouchableOpacity> */}
  //      </View>
  //    );
  //  }

  imageViewBtn = () => {
    this.setState({ isImageViewVisible: true });
  };

  setImage = (ind, path) => {

    // {
    //   source: {
    //     uri:
    //     "https://cdn.pixabay.com/photo/2017/08/17/10/47/paris-2650808_960_720.jpg"
    //   },
    //   //  title: "Paris",
    //   //  width: 806,
    //   //  height: 720
    // },
    var obj = {};
    var src = {};
    var arr = [];
    console.log(path.length);
    console.log(path);
    // path.map(function (myObj) {
    //   obj['uri'] = myObj
    // }

    // const a = ['a', 'b', 'c'];
    const o = path.reduce((s, path) => {
      s[path] = path;
      // s['uri'] = path;
      return s;
    }, {});

    console.log(o, " ooooo");

    // );
    // const arr = ['a', 'b', 'c'],
    for (let i = 0; i < path.length; i++) {
      obj['uri'] = path;
      src['source'] = obj;
    }



    console.log(obj);
    console.log(src);

    this.setState({
      imageIndex: ind,
      isImageViewVisible: true
    })
    // {
    //   path.map((src, key) => (
    //     this.setState({ img_view: src })
    //   ))}

    // console.log(this.state.img_view);

  }

  markerClick(lat, long) {
    //  var url ="https://www.google.com/maps/dir/?api=1&travelmode=driving&dir_action=navigate&destination=6.927079,79.861244";
    var url = `https://www.google.com/maps/dir/?api=1&travelmode=driving&dir_action=navigate&destination=${lat},${long}`;

    Linking.canOpenURL(url)
      .then(supported => {
        if (!supported) {
          console.log("Can't handle url: " + url);
        } else {
          return Linking.openURL(url);
        }
      })
      .catch(err => console.error("An error occurred", err));
  }

  onRegionChange(region) {
    this.setState({ region });
  }

  makeCall = p_no => {
    if (this.state.Token == null) {
      this.props.navigation.push("Login");
    } else {
      // call = () => {
      const args = {
        number: p_no,
        prompt: false
      };
      call(args).catch(console.error);
      // };
    }
  };

  saveID_ad(ID_ad) {
    localstor.saveItem("ID_ad", ID_ad);
  }

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      // this.getUserDetails();
      // this.getPickerElement();
      this.setState({ isLoading: false });
    }, 500);
  };

  componentDidMount() {

    const { navigation } = this.props;

    this.focusListener = navigation.addListener(
      "didFocus",
      () => {
        this.setState(({ uniqueValue }) => ({
          uniqueValue: uniqueValue + 1
        }));
        this.setState({ isLoading: true });
        this.ShowAlertWithDelay();
        this.receiveToken();
      });
  }

  componentWillMount() {
    BackHandler.addEventListener(
      "hardwareBackPress",
      this.onBackPress
    );
  }

  onBackPress = () => {
    this.props.navigation.goBack();
    // this.props.navigation.push('MainScreen')
    return true;
  };

  // removeID_ad(e) {
  //     e.preventDefault();
  //     localstor.removeItem("ID_ad");
  //     //this.setState({ Token: null })
  //     //  this.props.navigation.goBack();
  //     //  this.props.navigation.push('MainScreen');
  //     //this.setState({Islogin:false});
  //     //console.log(Islogin.toString())
  // }

  componentWillUnmount() {
    this.focusListener.remove();
    BackHandler.removeEventListener(
      "hardwareBackPress",
      this.onBackPress
    );
  }

  receiveToken() {
    localstor.retrieveItem("userNewToken").then(result => {
      if (result !== null) {
        this.setState({ isLogin: true, Token: result });
      } else {
        this.setState({ Token: null });
      }
    });
  }

  render() {
    let Total = this.props.navigation.state.params.TotalJson;
    this.saveID_ad("");
    // console.log(Total)
    const { isImageViewVisible, imageIndex } = this.state;
    let idxImg = 0;
    let images = [];
    //   if (this.state.isLoading) {
    //     return (
    //       <View style={styles.loader}>
    //         <ActivityIndicator size="large" color="orange" />
    //       </View>
    //     )
    //   }
    // else{
    //     if (this.state.isLogin == false) {
    //       this.props.navigation.goBack();
    //       this.props.navigation.push('Login');
    //     }

    return (
      <SafeAreaView>
        <Loader isLoading={this.state.isLoading} />
        <ScrollView style={{ flexDirection: "column" }}>
          {/* {Total[0].details.map((item1, key) => ( */}
          <View>
            <View>
              <View style={styles.header}></View>
              <Image
                style={styles.avatar_ad}
                source={{
                  uri:
                    "https://bootdey.com/img/Content/avatar/avatar7.png"
                }}
              />
              <View
                style={{
                  marginTop: 90,
                  alignSelf: "center",
                  position: "absolute"
                }}
              >
                <Text
                  style={{ alignSelf: "center" }}
                  value={Total[0].user_firstname}
                >
                  {Total[0].user_firstname}
                </Text>
                <TouchableOpacity
                  onPress={() =>
                    this.makeCall(Total[0].mobile_no_1)
                  }
                >
                  {this.state.Token == null ? (
                    <Text>07XXXXXXXX</Text>
                  ) : (
                      <Text>{Total[0].mobile_no_1}</Text>
                    )}
                  <Image
                    style={{ alignSelf: "center" }}
                    source={require("../assets/call.png")}
                  />
                </TouchableOpacity>
              </View>
              {/* {UserDetails.reg_user.gender == "M" ? (
                <Image
                  style={styles.avatar}
                  source={{
                    uri: "https://bootdey.com/img/Content/avatar/avatar7.png"
                  }}
                />
              ) : (
                <Image
                  style={styles.avatar}
                  source={{
                    uri: "https://bootdey.com/img/Content/avatar/avatar3.png"
                  }}
                />
              )} */}

              <Text
                style={[
                  styles.title
                  // { alignSelf: "center" }
                ]}
              >
                {Total[0].title}
              </Text>
              <View style={styles.AdView}>
                <View
                  style={styles.cardView}
                  underlayColor="white"
                >
                  <View style={styles.cardcontiner}>
                    {/* <View style={[styles.ImageContainerView, { width:'20%' }]}> */}
                    {/* {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "CATL") ? 
                      //  <Image
                      //                     style={[styles.ImageContainerView, { width:'100%' }]}
                      //                     source={{ uri:Total[0].details[0].image_path}}
                      //                     />
                       <Image
                                          style={[styles.ImageContainerView, { width:'100%' }]}
                                          source={{ uri:Total[0].image_path}}
                                          />
                      : null} */}
                    <View style={[{ width: "20%" }]}>
                      {Total[0].advert_type == "SELLER" &&
                        Total[0].prodsvc_id == "CATL" ? (
                          <Image
                            source={require("../assets/cattle_ad.png")}
                          />
                        ) : null}
                      {Total[0].advert_type == "BUYER" &&
                        Total[0].prodsvc_id == "CATL" ? (
                          <Image
                            source={require("../assets/cattle_ad.png")}
                          />
                        ) : null}
                      {Total[0].advert_type == "SELLER" &&
                        Total[0].prodsvc_id == "FEED_FOD" ? (
                          <Image
                            source={require("../assets/fodder_ad.png")}
                          />
                        ) : null}
                      {Total[0].advert_type == "BUYER" &&
                        Total[0].prodsvc_id == "FEED_FOD" ? (
                          <Image
                            source={require("../assets/fodder_ad.png")}
                          />
                        ) : null}
                      {Total[0].advert_type == "SELLER" &&
                        Total[0].prodsvc_id == "FEED_SIL" ? (
                          <Image
                            source={require("../assets/silage_ad.png")}
                          />
                        ) : null}
                      {Total[0].advert_type == "BUYER" &&
                        Total[0].prodsvc_id == "FEED_SIL" ? (
                          <Image
                            source={require("../assets/silage_ad.png")}
                          />
                        ) : null}
                      {Total[0].advert_type == "SELLER" &&
                        Total[0].prodsvc_id == "EQU" ? (
                          <Image
                            source={require("../assets/equ_ad.png")}
                          />
                        ) : null}
                      {Total[0].advert_type == "BUYER" &&
                        Total[0].prodsvc_id == "EQU" ? (
                          <Image
                            source={require("../assets/equ_ad.png")}
                          />
                        ) : null}
                      {Total[0].prodsvc_id == "SERV_AI" ? (
                        <Image
                          source={require("../assets/ai_ad.png")}
                        />
                      ) : null}
                    </View>
                    <View style={{ width: "36%" }}>
                      <Text style={styles.buttonText1}>

                        {I18n.t("ad_id")}
                      </Text>
                      <Text style={styles.buttonText1}>

                        {I18n.t("dis_name")}
                      </Text>
                      <Text style={styles.buttonText1}>

                        {I18n.t("impressions")}
                      </Text>
                      <Text style={styles.buttonText1}>

                        {I18n.t("ex_date")}
                      </Text>
                      {/* <Text style={styles.buttonText1}>
                                     
                                     {I18n.t("avi_bal")}
                                   </Text> */}
                      {/* {Total[0].advert_type == "SELLER" &&
                                   Total[0].prodsvc_id == "FEED_FOD" ? (
                                     <Text style={styles.buttonText1}>
                                       
                                       {I18n.t("pri_per_kg")}
                                     </Text>
                                   ) : null} */}
                    </View>

                    <View style={{ width: "35%" }}>
                      <Text
                        style={styles.buttonText1}
                        value={Total[0].advert_id}
                      >
                        {" :  "}
                        {Total[0].advert_id}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={Total[0].dist_id}
                      >
                        {" :  "}
                        {Total[0].dist_des}
                      </Text>
                      <Text
                        style={styles.buttonText1}
                        value={Total[0].impressions}
                      >
                        {" :  "}
                        {Total[0].impressions}
                      </Text>
                      {/* <Text
                                     style={styles.buttonText1}
                                     value={Total[0].bal_avail}
                                   >
                                     {" :  "}
                                     {Total[0].bal_avail}
                                   </Text> */}

                      {/* {Total[0].advert_type == "SELLER" &&
                                   Total[0].prodsvc_id == "FEED_FOD" ? (
                                     <Text
                                       style={styles.buttonText1}
                                       value={Total[0].price_perkg}
                                     >
                                       {" :  "}
                                       {Total[0].price_perkg}
                                     </Text>
                                   ) : null} */}
                      <Text
                        style={styles.buttonText1}
                        value={Total[0].expires_on}
                      >
                        {" :  "}
                        {Total[0].expires_on}
                      </Text>
                    </View>

                  </View>
                  <View
                    style={{ width: "100%", marginTop: "1%", marginLeft: "5%" }}
                  >
                    {Total[0].available_status == "S" ? (
                      <Text style={styles.labal_sold}>
                        {Total[0].available_status_des}
                      </Text>
                    ) : null}
                    {Total[0].available_status == "A" ? (
                      <Text style={styles.labal_avi}>
                        {Total[0].available_status_des}
                      </Text>
                    ) : null}
                    {Total[0].available_status == "C" ? (
                      <Text style={styles.labal_sold}>
                        {Total[0].available_status_des}
                      </Text>
                    ) : null}
                    {Total[0].available_status == "O" ? (
                      <Text style={styles.labal_avi}>
                        {Total[0].available_status_des}
                      </Text>
                    ) : null}
                  </View>
                </View>
                {
                  Total[0].details.map((item1, key) => (
            
                    
                  

                    <View>
                      <View key={key} style={styles.AdViewSub}>
                      
                        <View
                          style={styles.cardViewSub}
                          underlayColor="white"
                        >
                          <View style={styles.cardcontinerSub}>
                            {/* <View style={[styles.ImageContainerView, { width: '21%' ,marginLeft:'-5%'}]}>
                          {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "CATL") ?
                            //  <Image
                            //                     style={[styles.ImageContainerView, { width:'100%' }]}
                            //                     source={{ uri:Total[0].details[0].image_path}}
                            //                     />
                            <Image
                              style={[styles.ImageContainerView, { width: '100%' }]}
                              source={{ uri: Total[0].image_path }}
                            />
                            : null}
                          {(Total[0].advert_type == "BUYER" && Total[0].prodsvc_id == "CATL") ? <Image source={require('../assets/cattle_ad.png')} /> : null}
                          {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "FEED_FOD") ? <Image source={require('../assets/fodder_ad.png')} /> : null}
                          {(Total[0].advert_type == "BUYER" && Total[0].prodsvc_id == "FEED_FOD") ? <Image source={require('../assets/fodder_ad.png')} /> : null}
                          {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "FEED_SIL") ? <Image source={require('../assets/silage_ad.png')} /> : null}
                          {(Total[0].advert_type == "BUYER" && Total[0].prodsvc_id == "FEED_SIL") ? <Image source={require('../assets/silage_ad.png')} /> : null}
                          {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "EQU") ? <Image source={require('../assets/equ_ad.png')} /> : null}
                          {(Total[0].advert_type == "BUYER" && Total[0].prodsvc_id == "EQU") ? <Image source={require('../assets/equ_ad.png')} /> : null}
                          {(Total[0].prodsvc_id == "SERV_AI") ? <Image source={require('../assets/ai_ad.png')} /> : null}

                        </View> */}

                            <View style={{ width: "40%" }}>
                              {/* For Cattle , Fooder , Silage & Equipment */}
                              {/* {Total[0].prodsvc_id == "CATL" ||
                                       Total[0].prodsvc_id == "FEED_FOD" ||
                                       Total[0].prodsvc_id == "FEED_SIL" ||
                                       Total[0].prodsvc_id == "EQU" ? (
                                         <Text style={styles.buttonText}>
                                           
                                           {I18n.t("ad_id")}
                                         </Text>
                                       ) : null} */}

                              {/* For All Equipment */}
                              {Total[0].prodsvc_id == "EQU" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("equ")}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "EQU" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("qty")}
                                </Text>
                              ) : null}

                              {/* Only For Equipment Purch */}
                              {Total[0].advert_type == "BUYER" &&
                                Total[0].prodsvc_id == "EQU" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("comments")}
                                  </Text>
                                ) : null}

                              {/* Only For Equipment Sale */}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "EQU" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("unit_pri")}
                                  </Text>
                                ) : null}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "EQU" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("comments")}
                                  </Text>
                                ) : null}

                              {/* For All Silage */}
                              {Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("feed_type")}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("qty_kg")}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("packaging")}
                                </Text>
                              ) : null}

                              {/* Only For Silage Sale */}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "FEED_SIL" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("price")}
                                  </Text>
                                ) : null}
                              {/* {Total[0].advert_type == "SELLER" &&
                                       Total[0].prodsvc_id == "FEED_SIL" ? (
                                         <Text style={styles.buttonText}>
                                           
                                           {I18n.t("no_of_units")}
                                         </Text>
                                       ) : null} */}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "FEED_SIL" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("comments")}
                                  </Text>
                                ) : null}

                              {/* Only For Silage Purch */}
                              {Total[0].advert_type == "BUYER" &&
                                Total[0].prodsvc_id == "FEED_SIL" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("comments")}
                                  </Text>
                                ) : null}

                              {/* For All Fooder */}
                              {Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("feed_type")}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("qty_kg")}
                                </Text>
                              ) : null}

                              {/* Only For Fooder Sale */}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "FEED_FOD" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("pri_per_kg")}
                                  </Text>
                                ) : null}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "FEED_FOD" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("comments")}
                                  </Text>
                                ) : null}

                              {/* Only For Fodder Purch */}
                              {Total[0].advert_type == "BUYER" &&
                                Total[0].prodsvc_id == "FEED_FOD" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("comments")}
                                  </Text>
                                ) : null}

                              {/* For All Cattle */}
                              {/* {Total[0].prodsvc_id == "CATL" ? (<Text style={styles.buttonText}>  {I18n.t("breed_type")} : {item1.breed_type_des}</Text>) : null} */}
                              {Total[0].prodsvc_id == "CATL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("breed_type")}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "CATL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("gender")}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "CATL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("avi_bal")}
                                </Text>
                              ) : null}

                              {/* Onle for the Cattle Sale */}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "CATL" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("status_parenting")}
                                  </Text>
                                ) : null}
                              {/* {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "CATL") ? <Text style={styles.buttonText}>  {I18n.t("status_prglac")} </Text> : null} */}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "CATL" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("age")}
                                  </Text>
                                ) : null}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "CATL" ? (
                                  <Text style={styles.buttonText}>

                                    {I18n.t("price_per_animal")}
                                  </Text>
                                ) : null}

                              {/* Only forc Cattle Purch */}

                              {/* For All Cattle */}
                              {Total[0].prodsvc_id == "CATL" ? (
                                <Text style={styles.buttonText}>

                                  {I18n.t("comments")}
                                </Text>
                              ) : null}
                            </View>

                            <View style={{ width: "45%" }}>
                              {/* {Total[0].prodsvc_id == "CATL" ||
                                       Total[0].prodsvc_id == "FEED_FOD" ||
                                       Total[0].prodsvc_id == "FEED_SIL" ||
                                       Total[0].prodsvc_id == "EQU" ? (
                                         <Text
                                           style={styles.buttonText}
                                           value={item1.advert_id}
                                         >
                                           
                                           {item1.advert_id}
                                         </Text>
                                       ) : null} */}

                              {Total[0].prodsvc_id == "EQU" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.equip_catid}
                                >
                                  {" :  "}
                                  {item1.equip_catid_des}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "EQU" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.avail_bal}
                                >
                                  {'\n'}
                                  {" :  "}
                                  {parseFloat(item1.avail_bal)}
                                </Text>
                              ) : null}
                              {Total[0].advert_type == "BUYER" &&
                                Total[0].prodsvc_id == "EQU" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.equip_purch_comments}
                                  >
                                    {" :  "}
                                    {item1.equip_purch_comments}
                                  </Text>
                                ) : null}

                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "EQU" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.equip_price}
                                  >
                                    {" :  "}
                                    {parseFloat(item1.equip_price)}
                                  </Text>
                                ) : null}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "EQU" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.equip_purch_comments}
                                  >
                                    {" :  "}
                                    {item1.equip_comments}
                                  </Text>
                                ) : null}

                              {Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.feed_type}
                                >
                                  {" :  "}
                                  {item1.feed_type_des}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.available_bal}
                                >
                                  {" :  "}
                                  {parseFloat(item1.available_bal)}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "FEED_SIL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.packaging}
                                >
                                  {" :  "}
                                  {item1.packaging_des}
                                </Text>
                              ) : null}

                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "FEED_SIL" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.price_per_kg}
                                  >
                                    {" :  "}
                                    {parseFloat(item1.price_per_kg)}
                                  </Text>
                                ) : null}
                              {/* {Total[0].advert_type == "SELLER" &&
                                       Total[0].prodsvc_id == "FEED_SIL" ? (
                                         <Text
                                           style={styles.buttonText}
                                           value={item1.no_of_packs}
                                         >
                                           {" :  "}
                                           {item1.no_of_packs}
                                         </Text>
                                       ) : null} */}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "FEED_SIL" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.comments}
                                  >
                                    {" :  "}
                                    {item1.comments}
                                  </Text>
                                ) : null}

                              {Total[0].advert_type == "BUYER" &&
                                Total[0].prodsvc_id == "FEED_SIL" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.comments}
                                  >
                                    {" :  "}
                                    {item1.comments}
                                  </Text>
                                ) : null}

                              {Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.feed_type}
                                >
                                  {" :  "}
                                  {item1.feed_type_des}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "FEED_FOD" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.avail_bal}
                                >
                                  {" :  "}
                                  {parseFloat(item1.avail_bal)}
                                </Text>
                              ) : null}

                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "FEED_FOD" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.price_perkg}
                                  >
                                    {" :  "}
                                    {parseFloat(item1.price_perkg)}
                                  </Text>
                                ) : null}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "FEED_FOD" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.comments}
                                  >
                                    {" :  "}
                                    {item1.comments}
                                  </Text>
                                ) : null}

                              {Total[0].advert_type == "BUYER" &&
                                Total[0].prodsvc_id == "FEED_FOD" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.comments}
                                  >
                                    {" :  "}
                                    {item1.comments}
                                  </Text>
                                ) : null}

                              {Total[0].prodsvc_id == "CATL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.breed_type}
                                >
                                  {" :  "}
                                  {item1.breed_type_des}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "CATL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.gender}
                                >
                                  {" :  "}
                                  {item1.gender_des}
                                </Text>
                              ) : null}
                              {Total[0].prodsvc_id == "CATL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.available_bal}
                                >
                                  {" :  "}
                                  {item1.available_bal}
                                </Text>
                              ) : null}

                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "CATL" ? (
                                  <Text
                                    style={styles.buttonText}
                                    value={item1.status_ofparenting}
                                  >
                                    {" :  "}
                                    {item1.status_ofparenting_des}
                                  </Text>
                                ) : null}
                              {/* {(Total[0].advert_type == "SELLER" && Total[0].prodsvc_id == "CATL") ? <Text style={styles.buttonText} value={item1.status_prglac}  > {item1.status_prglac}</Text> : null} */}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "CATL" ? (
                                  <View>
                                    {item1.age_years == 0 ? (
                                      <Text
                                        style={styles.buttonText}
                                        value={item1.age_years}
                                      >
                                        {" :  "}
                                        {item1.age_months}{" "}
                                        {I18n.t("month")}
                                      </Text>
                                    ) : (
                                        <Text
                                          style={styles.buttonText}
                                          value={item1.age_years}
                                        >
                                          {" :  "}
                                          {item1.age_years}{" "}
                                          {I18n.t("year")} {" & "}
                                          {item1.age_months}{" "}
                                          {I18n.t("month")}
                                        </Text>
                                      )}
                                  </View>
                                ) : null}
                              {Total[0].advert_type == "SELLER" &&
                                Total[0].prodsvc_id == "CATL" ? (
                                  item1.price !== "0.00" ? (
                                    <NumberFormat
                                      value={parseFloat(item1.price)}
                                      displayType={"text"}
                                      thousandSeparator={true}
                                      // decimalSeparator={"."}
                                      // prefix={"Rs."}
                                      renderText={value =>
                                        <Text
                                          style={styles.buttonText}
                                          value={value}
                                        >
                                          {" :  "}
                                          {value}

                                        </Text>
                                      }
                                    />
                                  ) : item1.price == "0.00" ? (
                                    <Text style={styles.buttonText}>
                                      {" :  "}
                                      {I18n.t("not_giv")}
                                    </Text>
                                  ) : null
                                ) : null}

                              {Total[0].prodsvc_id == "CATL" ? (
                                <Text
                                  style={styles.buttonText}
                                  value={item1.comments}
                                >
                                  {" :  "}
                                  {item1.comments}
                                </Text>
                              ) : null}
                              <View style={styles.cardcontinerSub}>
                                <View
                                  style={{
                                    width: "100%",
                                    marginLeft: "5%",
                                    marginTop: "3%",
                                  }}
                                >
                                  {item1.sold_status == "S" ? (
                                    <Text style={styles.labal_sold}>
                                      {item1.sold_status_des}
                                    </Text>
                                  ) : null}
                                  {item1.sold_status == "A" ? (
                                    <Text style={styles.labal_avi}>
                                      {item1.sold_status_des}
                                    </Text>
                                  ) : null}
                                  {item1.purch_status == "C" ? (
                                    <Text style={styles.labal_sold}>
                                      {item1.purch_status_des}
                                    </Text>
                                  ) : null}
                                  {item1.purch_status == "O" ? (
                                    <Text style={styles.labal_avi}>
                                      {item1.purch_status_des}
                                    </Text>
                                  ) : null}
                                </View>
                              </View>
                            </View>

                          </View>

                        </View>

                      </View>
                      <View>
                        
                              
                              {item1.image_path.map(name => ( 
                              
                                <Image
                                key={'name-${index}'}
                                style={{width: 100, height: 100}}
                                source={{uri:{name}}}
                              />
                              
                               
                                ))}
                              </View>

                      {item1.image_path !== undefined ? (
                        <Text style={[styles.title, { marginLeft: '-1%', marginTop: '1%', marginBottom: '1%' }]}>{I18n.t("Image")}</Text>
                      ) : null}


                      {item1.image_path !== undefined ? (
                        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                          {item1.image_path[0] == null ? (<Text style={[styles.buttonText, { marginLeft: '5%' }]}>{I18n.t("img_no")}</Text>) : null}
                          
                          {item1.image_path.map((item_img, index) => {
                            let idx = idxImg;
                            const imageBtn = <TouchableOpacity
                              key={index}
                              //  onPress={() =>
                                //  this.setImage(index , item1.image_path)}
                              onPress={() => {
                                this.setState({
                                  imageIndex: idx,
                                  isImageViewVisible: true
                                });
                              }}
                            >
                              <View>
                              
                              {item1.image_path.map(name => ( 
                              
                                <Image
                                style={styles.ImageContainerView_ad_view}
                                source={{uri:name}}
                              />
                               
                                ))}
                              </View>
                              
                              {/* <Image
                                style={styles.ImageContainerView_ad_view}
                                 resizeMode="cover"
                                //  source={item_img.source}
                                
                                // source={{ uri: `${this.state.item_img}` }}
                                // source={{
                                //  @ uri: this.state.item_img
                                // }}
                              /> */}
                            </TouchableOpacity>
                            images.push({ 'url': this.state.item_img });
                            idxImg++;
                            return (
                              imageBtn
                            )
                          })}
                        </View>) : null}

                    </View>
                  ))}
              </View>
            </View>
            <Text style={styles.title}>{I18n.t("loca")}</Text>
            <View style={styles.container_map}>
              <MapView
                style={styles.map}
                initialRegion={{
                  latitude: parseFloat(Total[0].lattitude),
                  longitude: parseFloat(Total[0].longitude),
                  latitudeDelta: 0.0922,
                  longitudeDelta: 0.0421 * ASPECT_RATIO
                }}
              //  customMapStyle={mapStyle}
              >
                <Marker
                  draggable
                  coordinate={{
                    latitude: parseFloat(Total[0].lattitude),
                    longitude: parseFloat(Total[0].longitude)
                  }}
                  //  pinColor={pinColor}
                  //  onPress={() =>
                  //    this.markerClick(
                  //      Total[0].lattitude,
                  //      Total[0].longitude
                  //    )
                  //  }
                  title={Total[0].user_firstname}
                />
              </MapView>
            </View>
            {/* <Text style={styles.title}>{I18n.t("Image")}</Text>
                         <View
                           style={{ flexDirection: "row", flexWrap: "wrap" }}
                         >
                           {item1.image_path.map((item_img, index) => (
                             <TouchableOpacity
                               key={index}
                                //  onPress={() =>
                                //    this.setImage(index , item1.image_path)}
                               onPress={() => {
                                 this.setState({
                                   imageIndex: index,
                                  //  isImageViewVisible: true
                                 });
                               }}
                             >
                               <Image
                                 style={styles.ImageContainerView_ad_view}
                                //  resizeMode="cover"
                                //  source={item_img.source}
                                 source={{
                                   uri:item_img
                                 }}
                               />
                             </TouchableOpacity>
                           ))}
                         </View>

                         <ImageView
                           //  glideAlways
                           images={item1.image_path}
                           imageIndex={this.state.imageIndex}
                           animationType="fade"
                           isVisible={this.state.isImageViewVisible}
                           renderFooter={imageIndex => (
                             <View style={styles.footer}>
                               <Text style={styles.offlineText}>
                                 {this.state.imageIndex + 1} /{" "}
                                 {item1.image_path.length}
                               </Text>
                             </View>
                           )}
                           onClose={() =>
                             this.setState({ isImageViewVisible: false })
                           }
                           onImageChange={index => {
                             this.setState({ imageIndex: index });
                             console.log(index);
                           }}
                         /> */}
          </View>

          {/* ))} */}
        </ScrollView>
        <Modal
          visible={isImageViewVisible}
          transparent={true}
          onRequestClose={() => this.setState({ isImageViewVisible: false })}
        >
          <ImageViewer
            imageUrls={images}
            index={imageIndex}
            renderHeader={() => (
              <TouchableOpacity
                onPress={() => this.setState({ isImageViewVisible: false })}
                style={{ position: 'absolute', top: 60, right: 10, backgroundColor: '#1111', zIndex: 100 }}
              >
                <Text style={{ color: 'white', fontSize: 20 }}> X </Text>
              </TouchableOpacity>
            )}
            enablePreload={true}
            enableSwipeDown={true}
            onSwipeDown={() => this.setState({ isImageViewVisible: false })}
            loadingRender={() => (
              <ActivityIndicator
                color={'white'}
                size="large"
                style={{
                  height: Dimensions.get('window').height,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            )}
          />
        </Modal>
      </SafeAreaView>
    );
    // }
  }
}