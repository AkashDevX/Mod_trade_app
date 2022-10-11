import React, { Component } from 'react';
import {
  Alert, BackHandler,
  Image,
  Keyboard, SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import I18n from 'react-native-i18n';
import ImagePicker from 'react-native-image-picker';
import { APIUrl } from '../api/APIUrl';
import styles from '../styles/Styles';
import { localstor } from './LocalStore';


export default class MyProfile extends Component {

  constructor(props) {
    super(props);
    this.state = {
      Token: '',
      isLoading: true,
      isLogin: false,
      ImageSource: null,
      data: null,
      Image_TAG: '',
      Lang: null
    }
  }

  componentDidMount() {
    this.receiveToken();
  }

  componentWillMount() {
    BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
  }

  componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
  }

  onBackPress = () => {

    this.props.navigation.goBack();
    // this.props.navigation.push('MainScreen')
    return true;
  }


  receiveToken() {
    localstor.retrieveItem('userToken').then((result) => {
      if (result !== null) {
        this.setState({ Token: result, isLogin: true });
        //alert(" UserId: " + this.state.UserId);
      } else {
        this.setState({ Token: '', isLogin: false });
      }
    });
  }

  LogOut(e) {
    this.removeToken(e);
    this.removeEmail(e);
    this.removePassword(e);
    this.props.navigation.goBack();
    this.props.navigation.push('MainScreen');
  }

  removeToken(e) {
    e.preventDefault();
    localstor.removeItem('userToken');
    // this.props.navigation.goBack();
    // this.props.navigation.push('MainScreen');
    //this.setState({Islogin:false});
    //console.log(Islogin.toString())
  }

  removeEmail(e) {
    e.preventDefault();
    localstor.removeItem('UserMail');
    // this.props.navigation.goBack();
    // this.props.navigation.push('MainScreen');
    //this.setState({Islogin:false});
    //console.log(Islogin.toString())
  }

  removePassword(e) {
    e.preventDefault();
    localstor.removeItem('UserPw');
    // this.props.navigation.goBack();
    // this.props.navigation.push('MainScreen');
    //this.setState({Islogin:false});
    //console.log(Islogin.toString())
  }


  selectPhotoTapped() {
    console.log('calll upload...');
    const options = {
      quality: 1.0,
      maxWidth: 240,
      maxHeight: 240,
      storageOptions: {
        skipBackup: true
      }
    };

    ImagePicker.showImagePicker(options, (response) => {
      // console.log('Response = ', response);

      if (response.didCancel) {
        console.log('User cancelled photo picker');
      }
      else if (response.error) {
        console.log('ImagePicker Error: ', response.error);
      }
      else if (response.customButton) {
        console.log('User tapped custom button: ', response.customButton);
      }
      else {
        let photo = { uri: response.uri }
        console.log(photo);
        const formdata = new FormData();
        formdata.append("user_profile", { uri: photo.uri, name: 'image.jpg', type: 'image/jpeg' })

        fetch(APIUrl.webserviceUrl + "/en/change_profile", {
          method: "POST",
          headers: {
            "Authorization": "Bearer" + " " + this.state.Token,
            "Accept": "application/json",
            "Content-Type": "multipart/form-data",
          },
          body: formdata,
        }).then(response => response.json())
          .then(responseJson => {
            console.log('responseJson :' + responseJson.message.toString())
            if (responseJson.success == true) {
              this.props.navigation.goBack();
              // this.props.navigation.push('MainScreen');
              Alert.alert("Profile photo was uploaded successfully!");
              Keyboard.dismiss();
              // this.setState({ ProfileDetails: null });
            }
          })
          .catch(error => {
            console.error(error);
          });

      }
    });
  }

  render() {
                              
    let UserDetails = this.props.navigation.state.params.Details;
    const { isLogin } = this.state;
    const { navigate } = this.props.navigation;
    // console.log("klnlk"+ UserDetails.reg_user.profile_img);

    return (
      <SafeAreaView>
        <ScrollView keyboardShouldPersistTaps={'handled'}>
          <View style={styles.container}>
            {/*<View style={styles.header}>
            </View> */}


            <View>
              <View
              style={{
                marginTop:20,
                marginBottom:-200,
                alignItems: "center",
                textAlign: "center"
              }}
              >
              <Image
                style={{ 
                  height: 150,
                  width: 150,
                  borderRadius:50
                }}

                source={
                  // require("../assets/avatar7.png")
                  // {uri:'UserDetails.reg_user.profile_img'}  === null ? require("../assets/avatar7.png") : UserDetails.reg_user.profile_img
                 { uri: UserDetails.reg_user.profile_img === null ? "https://bootdey.com/img/Content/avatar/avatar7.png" : UserDetails.reg_user.profile_img}
                  // require("../assets/avatar7.png")
                }
              />
              </View>
              
              <TouchableOpacity
                onPress={() => {
                  this.selectPhotoTapped()
                }}
                style={{
                  borderWidth: 1,
                  borderColor: 'rgba(0,0,0,0.2)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 48,
                  height: 48,
                  backgroundColor: '#fff',
                  borderRadius: 40,
                  marginTop: 170,
                  marginLeft: 100,
                  alignSelf: "center"
                }}
              >
                <Image source={require("../assets/camera.png")} />
              </TouchableOpacity>
            </View>

            <View style={styles.body}>
            <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View style={{ marginLeft: "2%" }} />
                <View style={{ marginLeft: "-40%" }} />
                <View
                  style={{
                    flexDirection: "row",
                    marginRight: "5%",
                    marginBottom: "-6%",
                    justifyContent: "flex-end",
                  }}
                >
                  <TouchableOpacity
                    style={styles.btn_tran}
                    onPress={() => navigate("EditProfile", {
                      Details: UserDetails
                    })}
                    
                  >
                    <Text style={styles.btn_tran_txt}>{I18n.t("editbtn")}</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.bodyContent}>
                <Text style={styles.name}>
                  {" "}
                  {UserDetails.reg_user.user_firstname}{" "}
                  {UserDetails.reg_user.user_lastname} ({" "}
                  {UserDetails.reg_user.user_shortname} )
                    </Text>
                {/* <Text style={styles.info}>Main Type of Bussness</Text> */}
                <Text></Text>
                <View style={styles.cardcontiner}>
                  <View style={{ width: "50%" }}>
                    <Text style={styles.description}>
                      {I18n.t("reg_no")}{" "}
                    </Text>
                    <Text style={styles.description}>
                      {I18n.t("email")}{" "}
                    </Text>
                    <Text style={styles.description}>
                      {I18n.t("mob_nos")}{" "}
                    </Text>
                    <Text style={styles.description}>
                      {I18n.t("id_no")} ({UserDetails.reg_user.type_of_id})
                        </Text>
                    <Text style={styles.description}>
                      {I18n.t("gender")}{" "}
                    </Text>
                    <Text style={styles.description}>
                      {I18n.t("pref_lang")}{" "}
                    </Text>
                    <Text style={styles.description}>
                      {I18n.t("address")}{" "}
                    </Text>
                  </View>
                  {/* <View >
                        <Text style={styles.description}> : </Text>
                        <Text style={styles.description}> : </Text>
                        <Text style={styles.description}> : </Text>
                        <Text style={styles.description}> : </Text>
                        <Text style={styles.description}> : </Text>
                        <Text style={styles.description}> : </Text>
                        <Text style={styles.description}> : </Text>
                      </View> */}
                  <View style={{ width: "50%" }}>
                    <Text
                      style={styles.description}
                      value={UserDetails.reg_user.regno}
                    >
                      {":  "}
                      {UserDetails.reg_user.regno}
                    </Text>
                    <Text
                      style={styles.description}
                      value={UserDetails.reg_user.email_address}
                    >
                      {":  "}
                      {UserDetails.reg_user.email_address}
                    </Text>
                    <Text
                      style={styles.description}
                      value={UserDetails.reg_user.mobile_no_1}
                    >
                      {":  "}
                      {UserDetails.reg_user.mobile_no_1}
                          /{" "}
                      {UserDetails.reg_user.mobile_no_2}
                    </Text>
                    <Text
                      style={styles.description}
                      value={UserDetails.reg_user.person_id}
                    >
                      {":  "}
                      {UserDetails.reg_user.person_id}
                    </Text>
                    <Text
                      style={styles.description}
                      value={UserDetails.reg_user.gender}
                    >
                      {":  "}
                      {UserDetails.reg_user.gender_des}
                    </Text>
                    <Text
                      style={styles.description}
                      value={UserDetails.reg_user.preferred_lang}
                    >
                      {":  "}
                      {UserDetails.reg_user.preferred_lang_des}
                    </Text>
                    <Text
                      style={styles.description}
                      value={UserDetails.reg_user.address_line_1}
                    >
                      {":  "}
                      {UserDetails.reg_user.address_line_1},{" "}
                      {UserDetails.reg_user.address_line_2},{" "}
                      {UserDetails.reg_user.address_line_3}.
                        </Text>
                  </View>
                </View>
              </View>
              {isLogin ?
                <TouchableOpacity
                  style={[styles.AllBtn, { marginHorizontal: 10 }]}
                  onPress={e => {
                    this.LogOut(e);
                  }}
                >
                  <Text style={styles.btn_txt}>{I18n.t("logout")}</Text>
                </TouchableOpacity>
                : null
              }
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}