import { Alert, BackHandler, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import React, { Component } from 'react';

import { APIUrl } from '../api/APIUrl';
// import all basic components
import I18n from 'react-native-i18n';
import Icon from 'react-native-vector-icons/Ionicons';
import Loader from './Loader';
import RNPickerSelect from 'react-native-picker-select';
import { localstor } from './LocalStore';
//import react in our code.
//This is an example code for NavigationDrawer//
import moment from 'moment';
import { pickerSelectStyles } from '../styles/SharedStyles';
import styles from '../styles/Styles';

export default class AdvExtend extends Component {

    constructor(props) {
        super(props);
        this.state = {
            Token: null,
            AdID: null,
            Lang: null,
            isLogin: false,
            isLoading: true,
            uniqueValue: 0,
            duration: '0',
            cr_date: '',
            ex_date: '',
            PickerHolder2: { 'ad_duration': [{ id: '', value: 'Select' }], 'gender': [{ id: '', value: 'Select' }], 'parenting_state': [{ id: '', value: 'Select' }], 'breed_type': [{ id: '', value: 'Select' }] },
            PickerHolder: '',
            dur_pre: '',
            imp: '',
            ex_n: '',
            date_current:'',
            // correctDate :moment(this.state.date_, 'YYYY-MM-DDTHH: mm: ss').format('YYYY-MM-DD HH:mm'),
            correctDate: moment(new Date()).format("YYYY-MM-DD hh:mm:ss")
        };

    }

    ShowAlertWithDelay = () => {

        setTimeout(() => {
            // this.getUserDetails();
            this.getAdDetails();
            this.getPickerElement();
            // this.setState({ isLoading: false });
            // console.log("show");

        }, 1000);

    }

    saveLang(Sellang) {
        localstor.saveItem("SelLang", Sellang);
    }

    receiveLang() {
        localstor.retrieveItem("SelLang").then(result => {
            if (result !== null) {
                this.setState({ Lang: result });
                I18n.locale = result;
                this.saveLang(result);
            } else {
                this.setState({ Lang: "en" });
            }
        });
    }

    getPickerElement = () => {


        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/dpdwn_catl_ad", {
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        }).then((response) => response.json())
            .then((responseJson) => {
                this.setState({ PickerHolder2: responseJson.data });
            }).catch((error) => {
                //Alert.alert("Alert", " please connect to internet");
                console.error(error);
            }, 5000);
    }

    getAdDetails = () => {
        this.setState({ isLoading: false });

        fetch(
            APIUrl.webserviceUrl +
            "/" +
            this.state.Lang +
            "/showtoextend/" + this.state.AdID,
            {
                headers: {
                    Authorization: "Bearer" + " " + this.state.Token,
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            }
        )
            .then(response => response.json())
            .then(responseJson => {
                this.setState({
                    //  isLoading: false,
                    PickerHolder: responseJson.data,
                    cr_date: responseJson.data.date_of_advert,
                    ex_date: responseJson.data.expires_on,
                    dur_pre: responseJson.data.advert_duration,
                    imp: responseJson.data.impressions
                });
                console.log(responseJson.data);
            })
            .catch(error => {
                //   Alert.alert(
                //     "No Internet Connection",
                //     " please connect Internet"
                //   );
                console.error(error);
            }, 2000);
    }
    displayAlert = (msg) => {
        setTimeout(() => {
          Alert.alert(msg);
        }, 200)
      }

    ExtFunction = () => {
        this.setState({ isLoading: true });

        const {new_date}=this.getCurrentDate();
        const { AdID } = this.state;
        const { cr_date } = this.state;
        const { dur_pre } = this.state;
        const { ex_date } = this.state;
        const { duration } = this.state;
        const ex_n = moment(new_date).add(this.state.duration, 'months').format("YYYY-MM-DD");
        const { imp } = this.state;
        console.log(ex_n);
        if(duration === '0')
        {
             this.setState({
                isLoading: false
             });
             this.displayAlert(I18n.t("adv_dura_select"));
             
    
        }
        else{
    
    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/extendadvert", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({

                advert_id: AdID,
                create_on: cr_date,
                duration: dur_pre,
                expire_on: ex_date,
                extend_by: duration,
                extend_to: ex_n,
                impressions: imp

            })
        })
            .then(response => response.json())
            .then(responseJson => {
                console.log(responseJson)
                if (
                    responseJson.success == true
                ) {
                    this.setState({
                        isLoading: false
                    });

                    Alert.alert(responseJson.message);
                    this.props.navigation.goBack();
                    this.props.navigation.push('MyAd');
                    // this.props.navigation.push("MainScreen");
                    // Keyboard.dismiss();
                }
                else {
                    this.setState({
                        isLoading: false
                    });
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });
        }
    }

    componentDidMount() {

        const { navigation } = this.props;
        this.focusListener = navigation.addListener('didFocus', () => {
            this.setState(({ uniqueValue }) => ({
                uniqueValue: uniqueValue + 1
            }));
            this.setState({ isLoading: true });
            this.ShowAlertWithDelay();
            this.receiveID_adv();
            this.receiveToken();
            this.receiveLang();
        });
    }

    componentWillMount() {
        BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
    }

    onBackPress = () => {

        this.props.navigation.goBack();
        // this.props.navigation.push('MainScreen')
        return true;
    }

    componentWillUnmount() {
        this.focusListener.remove();
        BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
    }

    receiveToken() {

        localstor.retrieveItem('userNewToken').then((result) => {

            if (result !== null) {
                this.setState({ isLogin: true, Token: result });
            } else {
                this.setState({ Token: null });
            }
        });
    }

    receiveID_adv() {

        localstor.retrieveItem('ID_adv').then((result) => {

            if (result !== null) {
                this.setState({ AdID: result });
                //console.log(this.state.Token+"test");
            } else {
                //alert("Not saved");
            }
        });
    }

    getCurrentDate(){
       
        var date = new Date().getDate();
        var month = new Date().getMonth() + 1;
        var year = new Date().getFullYear();

        return year + '-' + month + '-' + date; 

    }

    render() {

        // let Total = this.props.navigation.state.params.TotalJson;
        // console.log(this.state.AdID + " AdID - 02");
        // if (this.state.isLoading) {
        //   return (
        //     <View style={styles.loader}>
        //       <ActivityIndicator size="large" color="orange" />
        //     </View>
        //   )
        // }
        // else{
        //     if (this.state.isLogin == false) {
        //       this.props.navigation.goBack();
        //       this.props.navigation.push('Login');
        //     }

        const { cr_date, ex_date } = this.state;
        const {new_date}=this.getCurrentDate();
        const cr = moment(cr_date).format("YYYY-MM-DD");
        // const ex_n = moment(ex_date).add(this.state.duration, 'months').format("YYYY-MM-DD");
        const ex_n = moment(new_date).add(this.state.duration, 'months').format("YYYY-MM-DD");
        
        return (

            <SafeAreaView>
                <Loader isLoading={this.state.isLoading} />

                <ScrollView>
                    <View style={styles.mainScreenBox}>
                        <Text style={styles.title}>{I18n.t("ext_adv")}</Text>
                        <View>
                            <View style={styles.other}>
                                <View style={styles.AdTotal}>
                                    {/* <ImageBackground
                            // style={[styles.fixed, styles.containter]}
                            // source={{ uri: "login" }}
                                    source={require('../assets/orange_bg.png')}
                                    style={styles.imageStyle}
                            /> */}
                                    {/* <TouchableOpacity */}

                                    <View
                                        style={styles.cardView}
                                        underlayColor="white" y
                                    // onPress={() => this.goToFullAdvPage(item.advert_id)}
                                    // onPress={() =>
                                    //   this.props.navigation.push("AdvExtend", {
                                    //     TotalJson: item
                                    //   })
                                    // }
                                    >
                                        <View style={styles.cardcontiner}>
                                            {/* <View style={{ width: "20%", marginTop: "5%" }}>
                                            {item.prodsvc_id == "CATL" ? (
                                                <Image
                                                    source={require("../assets/cattle_ad.png")}
                                                />
                                            ) : null}

                                            {item.prodsvc_id == "FEED_FOD" ? (
                                                <Image
                                                    source={require("../assets/fodder_ad.png")}
                                                />
                                            ) : null}
                                            {item.prodsvc_id == "FEED_SIL" ? (
                                                <Image
                                                    source={require("../assets/silage_ad.png")}
                                                />
                                            ) : null}
                                            {item.prodsvc_id == "EQU" ? (
                                                <Image
                                                    source={require("../assets/equ_ad.png")}
                                                />
                                            ) : null}
                                            {item.prodsvc_id == "SERV_AI" ? (
                                                <Image
                                                    source={require("../assets/ai_ad.png")}
                                                />
                                            ) : null}
                                        </View> */}
                                            <View style={{ width: "60%" }}>
                                                <Text style={styles.buttonText1}>
                                                    {I18n.t("ad_id")}{" "}
                                                </Text>
                                                <Text style={styles.buttonText1}>
                                                    {I18n.t("Ad_Create_Date")}{" "}
                                                </Text>
                                                <Text style={styles.buttonText1}>
                                                    {I18n.t("day")}{" "}
                                                </Text>
                                                <Text style={styles.buttonText1}>
                                                    {I18n.t("ex_date")}{" "}
                                                </Text>
                                                <Text style={styles.buttonText1}>
                                                    {I18n.t("impressions")}{" "}
                                                </Text>
                                            </View>
                                            <View>
                                                <Text style={styles.buttonText1}>:  </Text>
                                                <Text style={styles.buttonText1}>:  </Text>
                                                <Text style={styles.buttonText1}>:  </Text>
                                                <Text style={styles.buttonText1}>:   </Text>
                                                <Text style={styles.buttonText1}>:  </Text>
                                            </View>
                                            <View style={{ width: "35%" }}>
                                                <Text
                                                    style={styles.buttonText1}
                                                    value={this.state.PickerHolder.advert_id}
                                                >
                                                    {this.state.PickerHolder.advert_id}
                                                </Text>
                                                <Text
                                                    style={styles.buttonText1}
                                                    value={cr}
                                                >
                                                    {cr}
                                                </Text>
                                                <Text
                                                    style={styles.buttonText1}
                                                    value={this.state.PickerHolder.advert_duration}
                                                >
                                                    {this.state.PickerHolder.advert_duration}
                                                </Text>
                                                <Text
                                                    style={styles.buttonText1}
                                                    value={this.state.PickerHolder.expires_on}
                                                >
                                                    {this.state.PickerHolder.expires_on}
                                                </Text>
                                                <Text
                                                    style={styles.buttonText1}
                                                    value={this.state.PickerHolder.impressions}
                                                >
                                                    {this.state.PickerHolder.impressions}
                                                </Text>
                                            </View>
                                            {/* 
                                        <View style={{ flexDirection: 'column', width: "18%", }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <View style={{ marginTop: "4%", height: "50%" }}>
                                                    {item.approval_status_des == "Pending" ? (
                                                        <Text style={styles.labal_pand}>
                                                            {item.approval_status_des}
                                                        </Text>
                                                    ) : null}
                                                    {item.approval_status_des == "Approved" ? (
                                                        <Text style={styles.labal_avi}>
                                                            {item.approval_status_des}
                                                        </Text>
                                                    ) : null}
                                                    {item.approval_status_des == "Rejected" ? (
                                                        <Text style={styles.labal_sold}>
                                                            {item.approval_status_des}
                                                        </Text>
                                                    ) : null}
                                                </View>
                                                <View style={{ marginTop: "4%" }}>
                                                    {item.active_status_des == "Discontinued" ? (
                                                        <Text style={styles.labal_pand}>
                                                            {item.active_status_des}
                                                        </Text>
                                                    ) : null}
                                                    {item.active_status_des == "Active" ? (
                                                        <Text style={styles.labal_avi}>
                                                            {item.active_status_des}
                                                        </Text>
                                                    ) : null}
                                                    {item.active_status_des == "Expired" ? (
                                                        <Text style={styles.labal_sold}>
                                                            {item.active_status_des}
                                                        </Text>
                                                    ) : null}
                                                </View>
                                            </View>
                                            <View style={{ alignItems: 'stretch', marginLeft: '-20%', marginTop: '40%', flexDirection: 'row', height: "50%" }}>
                                                <TouchableOpacity style={styles.btn_tran} onPress={() => this.goToFullAdvPage(item.advert_id)}>
                                                    <Text style={styles.btn_tran_txt}>{I18n.t("extend")}</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={styles.btn_tran} onPress={this._btn_si_onPress}>
                                                    <Text style={styles.btn_tran_txt}>{I18n.t("discontinue")}</Text>
                                                </TouchableOpacity>
                                            </View>
                                        </View> */}

                                            {/* <View style={styles.miniAdBoxRow}>
                                {item.detils.map((item1, key) =>
                                    <TouchableOpacity style={styles.miniAdBox} key={key} onPress={() => this.props.navigation.navigate('')}>

                                        <Text style={styles.buttonText1} value={item1.breed_type} key={key}>{item1.breed_type}</Text>

                                    </TouchableOpacity>
                                )}
                            </View> */}
                                        </View>
                                    </View>
                                    {/* </TouchableOpacity> */}
                                </View>
                            </View>
                        </View>

                        <Text style={styles.textitem}>{I18n.t("cur_date")}</Text>
                        <View style={[styles.picker_Style, { height: 50 }]}>
                            <Text style={styles.textitem}>{this.getCurrentDate()}</Text>
                        </View>
                        <View>
                            <Text style={styles.textitem}>{I18n.t("ext_dur")}</Text>
                            <View style={styles.picker_Style}>
                                <RNPickerSelect
                                
                                    placeholder={{ label: I18n.t("dropdown_placeholder"), value: "0" }}
                                    items={this.state.PickerHolder2["ad_duration"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                    onValueChange={(value) =>
                                        this.setState({ duration: value })
                                    }
                                    value={this.state.duration}
                                    ref={(el) => {
                                        this.adDurationPicker = el;
                                    }}
                                    InputAccessoryView={this.InputAccessoryView}
                                    useNativeAndroidPickerStyle={true}
                                    Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                    style={{ ...pickerSelectStyles }}
                                   
                                />
                            </View>
                        </View>
                        {this.state.duration !=='0' ?(
                            <View>
                        <Text style={styles.textitem}>{I18n.t("new")} {I18n.t("ex_date")}</Text>
                        <View style={[styles.picker_Style, { height: 50 }]}>
                            <Text style={styles.textitem}
                             >
                                
                                {ex_n}</Text>
                        </View>
                        </View>
                        ):null}
                        <TouchableOpacity
                            style={styles.AllBtn}
                            onPress={this.ExtFunction}
                        >
                            <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
                        </TouchableOpacity>

                        {/* <Text>Hi</Text>
                    <Text>{this.state.AdID}</Text>
                    <Text>{this.state.date}</Text>
                    <Text>{this.state.correctDate}</Text>
                    <Text>create {cr}</Text>
                    <Text>exp {ex}</Text>
                    <Text>extend {this.state.duration}</Text>
                    <Text>new exp {ex_n}</Text> */}
                    </View>
                </ScrollView>

            </SafeAreaView>
        );
        // }    

    }
}