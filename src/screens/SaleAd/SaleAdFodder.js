import { Alert, BackHandler, Image, Keyboard, KeyboardAvoidingView, NativeModules, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import React, { Component } from "react";

import { APIUrl } from '../../api/APIUrl';
import ActionSheet from 'react-native-actionsheet';
import COLOR from "../../styles/Color";
import CheckBox from '@react-native-community/checkbox';
import DatePicker from "react-native-datepicker";
import I18n from "react-native-i18n";
import Icon from 'react-native-vector-icons/Ionicons';
import ImagePicker from 'react-native-image-crop-picker';
import Loader from '../Loader';
import NumberFormat from "react-number-format";
import RNPickerSelect from 'react-native-picker-select';
import { localstor } from '../LocalStore';
import { pickerSelectStyles } from '../../styles/SharedStyles';
import styles from "../../styles/Styles";

var AndroidImagePicker = NativeModules.ImageCropPicker;


class SaleAdFodder extends Component {
    constructor(props) {
        super(props);
        this.state = {
            PickerHolder: { 'product': [{ id: '', value: 'Select' }], 'ad_duration': [{ id: '', value: 'Select' }], 'feed': [{ id: '', value: 'Select' }] },
            PickerHolder_pro: { 'province': [{ id: '', value: 'Select' }], 'distric': [{ id: '', value: 'Select' }], 'product': [{ id: '', value: 'Select' }], 'adtype': [{ id: '', value: 'Select' }] },
            DsHolder: [],
            Ds: null,
            Hav_date: null,
            Expect_date: null,
            qty_fod: null,
            Price_fod: null,
            hav: null,
            cho: null,
            lod: null,
            tran: null,
            checked: false,
            checked1: false,
            checked2: false,
            checked3: false,
            BarrelsStatus: false,
            BaleStatus: false,
            PolytheneStatus: false,
            Token: null,
            isLoading: true,
            isLogin: false,
            uniqueValue: 0,
            CB: null,
            CB1: null,
            CB2: null,
            CB3: null,
            per: false,
            Adid_Fod: null,
            row_no: null,
            seq_no: null,
            Ad_type: 'SELLER',
            DayFod: null,
            District: null,
            FeedRow_0_Fod: null,
            FeedRow_1_Fod: null,
            FeedRow_2_Fod: null,
            Pro_Ser_type: 'FEED_FOD',
            Comments: '',
            Lang: null,
            Ad_Title: null,
            img_key:0,
            imgcont_upld:0,
            imgcont_up_:null,
            images_up: null,
            ImageSource: null,
            img_up: null,
            Img_type: 'image/png'
        };
       
    }

    saveFeedRow_0_Fod(FeedRow_0_Fod) {
        localstor.saveItem("FeedRow_0_Fod", FeedRow_0_Fod);
    }
    saveFeedRow_1_Fod(FeedRow_1_Fod) {
        localstor.saveItem("FeedRow_1_Fod", FeedRow_1_Fod);
    }
    saveFeedRow_2_Fod(FeedRow_2_Fod) {
        localstor.saveItem("FeedRow_2_Fod", FeedRow_2_Fod);
    }
    saveAdid_Fod(Adid_Fod) {
        localstor.saveItem("Adid_Fod", Adid_Fod);
    }
    saveRowNoFod(RowNoFod) {
        localstor.saveItem("RowNoFod", RowNoFod);
    }
    saveSeqNoFod(SeqNoFod) {
        localstor.saveItem("SeqNoFod", SeqNoFod);
    }
    saveDayFod(DayFod) {
        localstor.saveItem("DayFod", DayFod);
    }
    saveLang(Sellang) {
        localstor.saveItem('SelLang', Sellang);
    }

    saveTitleFod(TitleFod) {
        localstor.saveItem("TitleFod", TitleFod);
    }

    receiveFeedRow_0_Fod() {
        localstor.retrieveItem("FeedRow_0_Fod").then(result => {
            if (result !== null) {
                this.setState({ FeedRow_0_Fod: result });
            } else {
            }
        });
    }
    receiveFeedRow_1_Fod() {
        localstor.retrieveItem("FeedRow_1_Fod").then(result => {
            if (result !== null) {
                this.setState({ FeedRow_1_Fod: result });
            } else {
            }
        });
    }
    receiveFeedRow_2_Fod() {
        localstor.retrieveItem("FeedRow_2_Fod").then(result => {
            if (result !== null) {
                this.setState({ FeedRow_2_Fod: result });
            } else {
            }
        });
    }
    receiveDayFod() {
        localstor.retrieveItem("DayFod").then(result => {
            if (result !== null) {
                this.setState({ DayFod: result });
            } else {
            }
        });
    }

    receiveTitleFod() {
        localstor.retrieveItem("TitleFod").then(result => {
            if (result !== null) {
                this.setState({ Ad_Title: result });
            } else {
            }
        });
    }

    receiveAdid_Fod() {
        localstor.retrieveItem("Adid_Fod").then(result => {
            if (result !== null) {
                this.setState({ Adid_Fod: result });
            } else {
                this.setState({ Adid_Fod: null });
            }
        });
    }
    receiveRowNoFod() {
        localstor.retrieveItem("RowNoFod").then(result => {
            if (result !== null) {
                this.setState({ row_no: result });
            } else {
            }
        });
    }
    receiveSeqNoFod() {
        localstor.retrieveItem("SeqNoFod").then(result => {
            if (result !== null) {
                this.setState({ seq_no: result });
            } else {
            }
        });
    }

    receiveLang() {
        localstor.retrieveItem('SelLang').then((result) => {
            if (result !== null) {
                this.setState({ Lang: result });
                I18n.locale = result;
                this.saveLang(result);
            } else {
                this.setState({ Lang: 'en' });
            }
        });
    }

    removeFeedRow_0_Fod(e) {
        e.preventDefault();
        localstor.removeItem('FeedRow_0_Fod');
    }
    removeFeedRow_1_Fod(e) {
        e.preventDefault();
        localstor.removeItem('FeedRow_1_Fod');
    }
    removeFeedRow_2_Fod(e) {
        e.preventDefault();
        localstor.removeItem('FeedRow_2_Fod');
    }
    removeDayFod(e) {
        e.preventDefault();
        localstor.removeItem('DayFod');
    }
    removeAdid_Fod(e) {
        e.preventDefault();
        localstor.removeItem('Adid_Fod');
    }
    removeTitleFod(e) {
        e.preventDefault();
        localstor.removeItem('TitleFod');
    }
    removeRowNoFod(e) {
        e.preventDefault();
        localstor.removeItem('RowNoFod');
    }
    removeSeqNoFod(e) {
        e.preventDefault();
        localstor.removeItem('SeqNoFod');
    }

    getPickerElement_pro = () => {

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/searchdropdown", {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
        }).then((response) => response.json())
            .then((responseJson) => {
                this.setState({
                    // isLoading: false,
                    PickerHolder_pro: responseJson.data
                });
            }).catch((error) => {
                //Alert.alert("Alert", " please connect to internet");
                console.error(error);
            });
            // console.log(responseJson.data);
        
    

    }

    getDs_Select = (selDis) => {

        this.setState({ District: selDis });
        // let myApiUrl = APIUrl.webserviceUrl + "/" + this.state.Lang +  "/district/";

        // fetch(myApiUrl + selDis,{
        //     headers: {
        //         'Accept': 'application/json',
        //         'Content-Type': 'application/json',
        //     },
        // })
        //     .then((response) => response.json())
        //     .then((responseJson) => {


        //         if (responseJson.success == true){
        //             this.setState({ isLoading: false, DsHolder: responseJson.data.distric });
        //         }
        //        else
        //        {
        //             //Alert.alert(responseJson.message);
        //             this.setState({DsHolder: []});
        //        }
        //     }).catch((error) => {
        //         //Alert.alert("Alert","iotyotot");
        //         console.error(error);
        //     });

    }

    getPickerElement = () => {

        if (this.state.Token !== null) {

            fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/dpdwn_feed_ad", {
                headers: {
                    Authorization: "Bearer" + " " + this.state.Token,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            }).then((response) => response.json())
                .then((responseJson) => {
                    this.setState({ isLoading: false, PickerHolder: responseJson.data });
                }).catch((error) => {
                    console.error(error);
                }, 5000);
        }
        else {
            this.props.navigation.navigate('Login');
        }
    }

    SubmitFunctionYes = () => {

        const { Ad_type } = this.state;
        const { DayFod } = this.state;
        const { Pro_Ser_type } = this.state;
        const { Ad_Title } = this.state;
        const { Adid_Fod } = this.state;
        const { District } = this.state;
        const { Ds } = this.state;
        const { qty_fod } = this.state;
        const { Hav_date } = this.state;
        const { Expect_date } = this.state;
        const { Price_fod } = this.state;
        const { feedType } = this.state;
        const { Comments } = this.state;
        const { CB } = this.state;
        const { CB1 } = this.state;
        const { CB2 } = this.state;
        const { CB3 } = this.state;
        const { images_up } = this.state;
        const adID = Adid_Fod ? Adid_Fod : ''
 
        const form = new FormData();
        form.append('advert_type', Ad_type)
        form.append('advert_duration', DayFod)
        form.append('prodsvc_id', Pro_Ser_type)
        form.append('advert_id', adID)
        form.append('title', Ad_Title)
        form.append('feed_details[feed_type]', feedType)
        form.append('feed_details[comments]', Comments)
        form.append('feed_details[district]', District)
        form.append('feed_details[ds]', Ds)
        form.append('feed_details[havested_date]', Hav_date)
        form.append('feed_details[expected_date]', Expect_date)
        form.append('feed_details[quantity]', qty_fod)
        form.append('feed_details[price_per_kg]', Price_fod)
        form.append('feed_details[harvested]', CB)
        form.append('feed_details[chopped]', CB1)
        form.append('feed_details[loaded]', CB2)
        form.append('feed_details[transported]', CB3)
        if (images_up !== null) {
            var cart = {};
            images_up.map(function (myObj) {
                cart = myObj
                form.append("feed_details[images][]", cart);
            });
        }

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/fodd_sale_adsave", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "multipart/form-data"
            },

            body: form,
        })
            .then(response => response.json())
            .then(responseJson => {
                console.log(responseJson);
                if (
                    responseJson.success == true
                ) {
                    this.setState({
                    });
                    this.saveDayFod(this.state.DayFod);
                    this.saveTitleFod(this.state.Ad_Title);
                    this.saveAdid_Fod(responseJson.data.advert_id.advert_id);
                    this.saveRowNoFod(responseJson.data.feed_sale_row);
                    this.saveSeqNoFod(responseJson.data.craetd_feed_seq + 1);
                    Alert.alert(responseJson.message);
                    this.props.navigation.goBack();
                    this.props.navigation.push("SaleAdFodder");
                    Keyboard.dismiss();
                } else {
                    if (responseJson.errors.advert_type) {
                        Alert.alert(

                            responseJson.errors.advert_type.toString()
                        );
                    } else if (responseJson.errors.advert_duration) {
                        Alert.alert(

                            responseJson.errors.advert_duration.toString()
                        );
                    } else if (responseJson.errors.prodsvc_id) {
                        Alert.alert(

                            responseJson.errors.prodsvc_id.toString()
                        );
                    }
                    else if (responseJson.errors.feed_details.feed_type) {
                        Alert.alert(

                            responseJson.errors.feed_details.feed_type.toString()
                        );
                    }

                    else if (responseJson.errors.feed_details.packaging) {

                        for (let key in responseJson.errors.feed_details.packaging) {

                            Alert.alert(responseJson.errors.feed_details.packaging[`${key}`].qty_kg.toString());

                        }

                    }
                    else {
                        if(images_up.length > 3){
            
                          this.displayAlert(I18n.t("alrt_Image_max"));
                           //this.displayAlert("test");
                          
                          
                        }else{
            
                          this.displayAlert(I18n.t("alrt_req_fied"));
                        }
                      }
                }
            })
            .catch(error => {
                console.error(error);
            });
    };
    SubmitFunctionCreateNew = () => {
        this.props.navigation.goBack();
        this.props.navigation.push('BuyAdCattle');
    }

    SubmitFunctionNo = (e) => {

        const { Ad_type } = this.state;
        const { DayFod } = this.state;
        const { Pro_Ser_type } = this.state;
        const { Ad_Title } = this.state;
        const { Adid_Fod } = this.state;
        const { District } = this.state;
        const { Ds } = this.state;
        const { qty_fod } = this.state;
        const { Hav_date } = this.state;
        const { Expect_date } = this.state;
        const { Price_fod } = this.state;
        const { feedType } = this.state;
        const { Comments } = this.state;
        const { CB } = this.state;
        const { CB1 } = this.state;
        const { CB2 } = this.state;
        const { CB3 } = this.state;
        const { images_up } = this.state;
        const adID = Adid_Fod ? Adid_Fod : ''

        const form = new FormData();
        form.append('advert_type', Ad_type)
        form.append('advert_duration', DayFod)
        form.append('prodsvc_id', Pro_Ser_type)
        form.append('advert_id', adID)
        form.append('title', Ad_Title)
        form.append('feed_details[feed_type]', feedType)
        form.append('feed_details[comments]', Comments)
        form.append('feed_details[district]', District)
        form.append('feed_details[ds]', Ds)
        form.append('feed_details[havested_date]', Hav_date)
        form.append('feed_details[expected_date]', Expect_date)
        form.append('feed_details[quantity]', qty_fod)
        form.append('feed_details[price_per_kg]', Price_fod)
        form.append('feed_details[harvested]', CB)
        form.append('feed_details[chopped]', CB1)
        form.append('feed_details[loaded]', CB2)
        form.append('feed_details[transported]', CB3)
        if (images_up !== null) {
            var cart = {};
            images_up.map(function (myObj) {
                cart = myObj
                form.append("feed_details[images][]", cart);
            });
        }

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/fodd_sale_adsave", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "multipart/form-data"
            },

            body: form,
        })
            .then(response => response.json())
            .then(responseJson => {
                console.log(responseJson);
                if (
                    responseJson.success == true
                ) {
                    this.setState({
                        per: true
                    });

                    this.removeAdid_Fod(e);
                    this.removeTitleFod(e);
                    this.removeSeqNoFod(e);
                    this.removeRowNoFod(e);
                    this.removeFeedRow_0_Fod(e);
                    this.removeFeedRow_1_Fod(e);
                    this.removeFeedRow_2_Fod(e);
                    this.removeDayFod(e);

                    Alert.alert(responseJson.message);
                    this.props.navigation.goBack();
                    this.props.navigation.push("MainScreen");
                    this.state.seq_no = null;
                    Keyboard.dismiss();
                } else {
                    if (responseJson.errors.advert_type) {
                        Alert.alert(

                            responseJson.errors.advert_type.toString()
                        );
                    } else if (responseJson.errors.advert_duration) {
                        Alert.alert(

                            responseJson.errors.advert_duration.toString()
                        );
                    } else if (responseJson.errors.prodsvc_id) {
                        Alert.alert(

                            responseJson.errors.prodsvc_id.toString()
                        );
                    }
                    else if (responseJson.errors.feed_details.feed_type) {
                        Alert.alert(

                            responseJson.errors.feed_details.feed_type.toString()
                        );
                    }
                    else if (responseJson.errors.feed_details.title) {
                        Alert.alert(

                            responseJson.errors.feed_details.title.toString()
                        );
                    }

                    else if (responseJson.errors.feed_details.packaging) {

                        for (let key in responseJson.errors.feed_details.packaging) {
                            i
                            Alert.alert(responseJson.errors.feed_details.packaging[`${key}`].qty_kg.toString());

                        }

                    }
                    else {
                        if(images_up.length > 3){
            
                          this.displayAlert(I18n.t("alrt_Image_max"));
                           //this.displayAlert("test");
                          
                          
                        }else{
            
                          this.displayAlert(I18n.t("alrt_req_fied"));
                        }
                      }
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionPre = () => {

        const { seq_no } = this.state;
        const { row_no } = this.state;
        const { Pro_Ser_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/pre_feed_load", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                sale_row_no: row_no,
                seq_no: seq_no,
                prodsvc_id: Pro_Ser_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                console.log("call **" + responseJson);
                console.log(responseJson);
                if (responseJson.success == true) {
                    console.log(responseJson);
                    console.log("1 undefined error:" + responseJson.data.length + " length");
                    this.setState({

                        feedType: responseJson.data.feed_type,
                        Comments: responseJson.data.comments,
                        District: responseJson.data.dist_id,
                        Ds: responseJson.data.ds_div_id,
                        Hav_date: responseJson.data.harvested_date,
                        Expect_date: responseJson.data.expected_date,
                        qty_fod: responseJson.data.qty_kg,
                        Price_fod: responseJson.data.price_perkg,

                    });


                    if (responseJson.data.havested == '1') {
                        this.setState({
                            CB: responseJson.data.havested,
                            checked: true,
                        })
                    }
                    if (responseJson.data.chopped == '1') {
                        this.setState({
                            CB: responseJson.data.chopped,
                            checked1: true,
                        })
                    }
                    if (responseJson.data.loaded == '1') {
                        this.setState({
                            CB: responseJson.data.loaded,
                            checked2: true,
                        })
                    }
                    if (responseJson.data.transported == '1') {
                        this.setState({
                            CB: responseJson.data.transported,
                            checked3: true,
                        })
                    }

                    Alert.alert(responseJson.message);

                    this.saveSeqNoFod(responseJson.data.seq_no);
                    this.receiveSeqNoFod();
                    Keyboard.dismiss();
                } else {
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionNxt = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Pro_Ser_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_feed_load", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                sale_row_no: row_no,
                seq_no: seq_no,
                prodsvc_id: Pro_Ser_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {

                    console.log(responseJson);
                    console.log("2 undefined error:" + responseJson.data.length + " length");
                    this.setState({

                        feedType: responseJson.data.feed_type,
                        Comments: responseJson.data.comments,
                        District: responseJson.data.dist_id,
                        Ds: responseJson.data.ds_div_id,
                        Hav_date: responseJson.data.harvested_date,
                        Expect_date: responseJson.data.expected_date,
                        qty_fod: responseJson.data.qty_kg,
                        Price_fod: responseJson.data.price_perkg,

                    });

                    if (responseJson.data.havested == '1') {
                        this.setState({
                            CB: responseJson.data.havested,
                            checked: true,
                        })
                    }
                    if (responseJson.data.chopped == '1') {
                        this.setState({
                            CB: responseJson.data.chopped,
                            checked1: true,
                        })
                    }
                    if (responseJson.data.loaded == '1') {
                        this.setState({
                            CB: responseJson.data.loaded,
                            checked2: true,
                        })
                    }
                    if (responseJson.data.transported == '1') {
                        this.setState({
                            CB: responseJson.data.transported,
                            checked3: true,
                        })
                    }

                    Alert.alert(responseJson.message);

                    this.saveSeqNoFod(responseJson.data.seq_no);
                    this.receiveSeqNoFod();
                    Keyboard.dismiss();
                } else {
                    this.saveSeqNoFod(seq_no + 1);
                    this.receiveSeqNoFod();
                    this.props.navigation.goBack();
                    this.props.navigation.push("SaleAdFodder");
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionUpdate = () => {

        const { Ad_type } = this.state;
        const { DayFod } = this.state;
        const { Pro_Ser_type } = this.state;
        const { Ad_Title } = this.state;
        const { Adid_Fod } = this.state;
        const { District } = this.state;
        const { Ds } = this.state;
        const { qty_fod } = this.state;
        const { Hav_date } = this.state;
        const { Expect_date } = this.state;
        const { Price_fod } = this.state;
        const { feedType } = this.state;
        const { Comments } = this.state;
        const { CB } = this.state;
        const { CB1 } = this.state;
        const { CB2 } = this.state;
        const { CB3 } = this.state;
        const { row_no } = this.state;
        const { seq_no } = this.state;


        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_foddsale", {
            method: "PUT",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({

                prodsvc_id: Pro_Ser_type,
                sale_row_no: row_no,
                advert_id: Adid_Fod,
                title: Ad_Title,
                feed_details: {
                    seq_no: seq_no,
                    feed_type: feedType,
                    comments: Comments,
                    district: District,
                    ds: Ds,
                    havested_date: Hav_date,
                    expected_date: Expect_date,
                    quantity: qty_fod,
                    price_per_kg: Price_fod,
                    harvested: CB,
                    chopped: CB1,
                    loaded: CB2,
                    transported: CB3
                }

            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {

                    Alert.alert(responseJson.message);
                    this.SubmitFunctionNextForUpdate();
                    Keyboard.dismiss();
                }
                else if (responseJson.errors.feed_details.feed_type) {
                    Alert.alert(

                        responseJson.errors.feed_details.feed_type.toString()
                    );
                }

                else if (responseJson.errors.feed_details.packaging) {

                    for (let key in responseJson.errors.feed_details.packaging) {

                        Alert.alert(responseJson.errors.feed_details.packaging[`${key}`].qty_kg.toString());

                    }

                }
                else {
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionNextForUpdate = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Pro_Ser_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_feed_load", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                sale_row_no: row_no,
                seq_no: seq_no,
                prodsvc_id: Pro_Ser_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {

                    console.log("next for update : $$$" + responseJson.data.length + " length");
                    console.log(responseJson);
                    this.setState({

                        feedType: responseJson.data.feed_type,
                        Comments: responseJson.data.comments,
                        District: responseJson.data.dist_id,
                        Ds: responseJson.data.ds_div_id,
                        Hav_date: responseJson.data.harvested_date,
                        Expect_date: responseJson.data.expected_date,
                        qty_fod: responseJson.data.qty_kg,
                        Price_fod: responseJson.data.price_perkg,

                    });

                    if (responseJson.data.havested == '1') {
                        this.setState({
                            CB: responseJson.data.havested,
                            checked: true,
                        })
                    }
                    if (responseJson.data.chopped == '1') {
                        this.setState({
                            CB: responseJson.data.chopped,
                            checked1: true,
                        })
                    }
                    if (responseJson.data.loaded == '1') {
                        this.setState({
                            CB: responseJson.data.loaded,
                            checked2: true,
                        })
                    }
                    if (responseJson.data.transported == '1') {
                        this.setState({
                            CB: responseJson.data.transported,
                            checked3: true,
                        })
                    }

                    Alert.alert(responseJson.message);

                    this.saveSeqNoFod(responseJson.data.seq_no);
                    this.receiveSeqNoFod();
                    Keyboard.dismiss();
                }
                else {
                    this.saveSeqNoFod(seq_no + 1);
                    this.receiveSeqNoFod();
                    this.props.navigation.goBack();
                    this.props.navigation.push("SaleAdFodder");
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionDelete = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Pro_Ser_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/delete_feed_sellad", {
            method: "DELETE",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                sale_row_no: row_no,
                seq_no: seq_no,
                prodsvc_id: Pro_Ser_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {
                    this.saveSeqNoFod(seq_no);
                    this.receiveSeqNoFod();
                    Alert.alert(responseJson.message);
                    this.SubmitFunctionNextForUpdate();
                    Keyboard.dismiss();
                } else {
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });

    };


    saveTitleFod(TitleFod) {
        localstor.saveItem("TitleFod", TitleFod);
    }
    receiveTitleFod() {
        localstor.retrieveItem("TitleFod").then(result => {
            if (result !== null) {
                this.setState({ Ad_Title: result });
            } else {
            }
        });
    }

    showActionSheet = () => {
        this.ActionSheet.show()
    }
    delimg_ = (index) => {
        const img_key=this.state.img_key
        const newImages = this.state.images_up.filter(element => element.name !== index);
        this.setState({ images_up: newImages });
        
    
        const imgcont_up = this.state.images_up.length;
        this.setState({ imgcont_up_: imgcont_up });
        
        
      }

    takeImageFromCamera = () => {
        ImagePicker.openCamera({
            width: 300,
            height: 400,
        }).then(image => {
            let images = [image];
            const { img_up } = this.state;
            if (img_up !== null) {
                images = images.concat(img_up);
            }
            this.setState({
                image: null,
                img_up: images,
                images_up: images.map((item, i) => {
                    return { uri: item.path, name: `filename${i}.jpg`, type: item.mime };
                })
            });
        });
    }

    chooseImageFromPicker = () => {
        if (Platform.OS === 'ios') {
            ImagePicker.openPicker({
                multiple: true,
                waitAnimationEnd: false,
                sortOrder: 'desc',
                includeExif: true,
                forceJpg: true,
                compressImageQuality: 0.4,
            }).then(images => {
                this.setState({
                    image: null,
                    img_up: images,
                    images_up: images.map((item, i) => {
                        return { uri: item.path, name: `filename${i}.jpg`, type: item.mime };
                    })
                });
            });
        } else {
            AndroidImagePicker.openPicker({
                multiple: true,
                waitAnimationEnd: false,
                sortOrder: 'desc',
                includeExif: true,
                forceJpg: true,
                compressImageQuality: 0.4,
            }).then(images_up => {
                this.setState({
                    image: null,
                    img_up: images_up,
                    images_up: images_up.map((item, i) => {
                        // return { uri: item.path, width: item.width, height: item.height, mime: item.mime };
                        return { uri: item.path, name: `filename${i}.jpg`, type: item.mime };

                    })
                });
            }).catch(e => console.log(e));
        }
    }

    displayAlert = (msg) => {
        setTimeout(() => {
          Alert.alert(msg);
        }, 200)
      }

    componentDidMount() {

        var that = this;
        var date = new Date().getDate();
        var pre_date = new Date().getDate() - 7;
        var pre_month = new Date().getMonth();
        var month = new Date().getMonth() + 1;
        var year = new Date().getFullYear();
        var nxt_year = new Date().getFullYear() + 1;

        that.setState({
            date_max_fr: year + '-' + month + '-' + date,
        });

        const { navigation } = this.props;
        this.focusListener = navigation.addListener("didFocus", () => {
            this.setState(({ uniqueValue }) => ({
                uniqueValue: uniqueValue + 1
            }));
            this.props.navigation.goBack();
            this.setState({
                isLoading: true,
                DayFod: "",
                Ad_Title: "",
                qty_fod: "",
                Price_fod: "",
                Expect_date: "",
                District: "",
                Hav_date: "",
                feedType: "",
                Comments: "",
                CB: '',
                checked: false,
                BarrelsStatus: false,
                CB1: '',
                checked1: false,
                BaleStatus: false,
                CB2: '',
                checked2: false,
                PolytheneStatus: false,
                CB3: '',
                checked3: false,
                quan_brl: "",
                no_of_brl: "",
                quan_bale: "",
                no_of_bale: "",
                quan_pb: "",
                no_of_pb: "",
                images_up: null
            });
            this.ShowAlertWithDelay();
            this.receiveLang();
            this.receiveToken();
            this.receiveAdid_Fod();
            this.receiveDayFod();
            this.receiveTitleFod();
            this.receiveRowNoFod();
            this.receiveSeqNoFod();
            this.receiveFeedRow_0_Fod();
            this.receiveFeedRow_1_Fod();
            this.receiveFeedRow_2_Fod();
        });
    }

    componentWillMount() {
        BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
    }

    componentWillUnmount() {
        this.focusListener.remove();
        BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
    }

    onBackPress = () => {
        this.props.navigation.push('MainScreen')
        return true;
    }

    receiveToken() {

        localstor.retrieveItem('userToken').then((result) => {

            if (result !== null) {
                this.setState({ isLogin: true, Token: result });
            } else {
                this.setState({ Token: null });
            }
        });
    }

    ShowAlertWithDelay = () => {
        setTimeout(() => {
            this.getPickerElement();
            this.getPickerElement_pro();
            this.setState({ isLoading: false });
        }, 2000);
    };

    toggle() {

        if (this.state.checked == false) {
            this.setState({ CB: '1' });
        }
        else {
            this.setState({ CB: '' });
        }
    }

    toggle1() {

        if (this.state.checked1 == false) {
            this.setState({ CB1: '1' });
        }
        else {
            this.setState({ CB1: '' });
        }
    }

    toggle2() {

        if (this.state.checked2 == false) {
            this.setState({ CB2: '1' });
        }
        else {
            this.setState({ CB2: '' });
        }
    }

    toggle3() {

        if (this.state.checked3 == false) {
            this.setState({ CB3: '1' });
        }
        else {
            this.setState({ CB3: '' });
        }
    }

    render() {
        const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
        return (
            <SafeAreaView>
                <Loader isLoading={this.state.isLoading} />
                <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
                    keyboardVerticalOffset={keyboardVerticalOffset}>
                    <ScrollView keyboardShouldPersistTaps={'handled'}>
                        <View style={styles.mainScreenBox}>
                            <Text style={styles.title}>{I18n.t("s_fodder")}</Text>

                            {this.state.Adid_Fod !== null ? (
                                <View>
                                    <Text style={styles.textitem}>
                                        {I18n.t("title")} : {this.state.Ad_Title}
                                    </Text>
                                    <Text style={styles.textitem}>
                                        {I18n.t("day")} : {this.state.DayFod} {I18n.t("month")}
                                    </Text>
                                </View>
                            ) : null}

                            {this.state.Adid_Fod == null ? (
                                <View style={{ flexDirection: "row" }}>
                                    <Text style={[styles.textitem, { width: "50%" }]}>
                                        {I18n.t("day")} *
                </Text>
                                    <Text style={[styles.textitem, { width: "50%" }]}>
                                        {I18n.t("title")} *
                </Text>
                                </View>
                            ) : null}

                            {this.state.Adid_Fod == null ? (
                                <View style={{ flexDirection: "row" }}>
                                    <View
                                        style={[
                                            styles.picker_Style,
                                            { width: "50%", marginRight: 5 }
                                        ]}
                                    >
                                        <RNPickerSelect
                                            placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                            items={this.state.PickerHolder["ad_duration"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                            onValueChange={(value) =>
                                                this.setState({ DayFod: value })
                                            }
                                            value={this.state.DayFod}
                                            ref={(el) => {
                                                this.durationPicker = el;
                                            }}
                                            InputAccessoryView={this.InputAccessoryView}
                                            useNativeAndroidPickerStyle={true}
                                            Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                            style={{ ...pickerSelectStyles }}
                                        />
                                    </View>
                                    <TextInput
                                        placeholder={I18n.t("title")}
                                        placeholderTextColor="#6F6E6E"
                                        onChangeText={Ad_Title => this.setState({ Ad_Title })}
                                        value={this.state.Ad_Title}
                                        style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                                    ></TextInput>
                                </View>
                            ) : null}

                            <View style={{ flexDirection: "row" }}>
                                <Text style={[styles.textitem, { width: "50%" }]}>
                                    {I18n.t("district")} *
                                </Text>
                                <Text style={[styles.textitem, { width: "50%" }]}>
                                    {I18n.t("ds")}
                                </Text>
                            </View>
                            <View style={{ flexDirection: "row" }}>
                                <View
                                    style={[styles.picker_Style, { width: "50%", marginRight: 5 }]}
                                >
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder_pro["distric"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.getDs_Select(value)
                                        }
                                        value={this.state.District}
                                        ref={(el) => {
                                            this.districtPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>

                                <View
                                    style={[styles.picker_Style, { width: "50%", marginLeft: 5 }]}
                                >
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.DsHolder.map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ Ds: value, search: false })
                                        }
                                        value={this.state.Ds}
                                        ref={(el) => {
                                            this.dsHolderPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View>

                            <View style={{ flexDirection: "row" }}>
                                <Text style={[styles.textitem, { width: "50%" }]}>
                                    {I18n.t("fodder_type")} *
                </Text>
                                <Text style={[styles.textitem, { width: "50%" }]}>
                                    {I18n.t("qty_kg")} *
                </Text>
                            </View>

                            <View style={{ flexDirection: "row" }}>
                                <View
                                    style={[
                                        styles.picker_Style,
                                        { width: "50%", marginRight: 5 }
                                    ]}
                                >
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["feed"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ feedType: value })
                                        }
                                        value={this.state.feedType}
                                        ref={(el) => {
                                            this.feedPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                                <TextInput
                                    placeholder={I18n.t("qty_kg")}
                                    placeholderTextColor="#6F6E6E"
                                    keyboardType="numeric"
                                    onChangeText={qty_fod => this.setState({ qty_fod })}
                                    value={this.state.qty_fod}
                                    style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                                ></TextInput>
                            </View>

                            <View style={{ flexDirection: 'row' }}>
                                {/* <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("no_of_units")} *</Text> */}
                                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("unit_pri")}</Text>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                {/* <TextInput
                ref={'no_of_units'}
                returnKeyType='next'
                keyboardType="numeric"
                blurOnSubmit={false}
                onSubmitEditing={() => this.focusNextField('unit_pri')}
                placeholder={I18n.t("no_of_units")}
                placeholderTextColor="#6F6E6E"
                maxLength={25}
                onChangeText={no_of_units => this.setState({ no_of_units })}
                value={this.state.no_of_units}
                style={[styles.txtinput, { width: '50%',marginRight:5 }]}
                ></TextInput> */}

                                <NumberFormat
                                    value={this.state.Price_fod}
                                    displayType={"text"}
                                    thousandSeparator={true}
                                    decimalSeparator={"."}
                                    // prefix={"Rs."}
                                    renderText={value => (
                                        <TextInput
                                            placeholder={I18n.t("unit_pri")}
                                            returnKeyType="next"
                                            onChangeText={Price_fod => this.setState({ Price_fod })}
                                            value={value}
                                            placeholderTextColor="#6F6E6E"
                                            maxLength={13}
                                            style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                                            keyboardType="numeric"
                                        />
                                    )}
                                />
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("hav_date")} *</Text>
                                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("exp_date")}</Text>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <DatePicker
                                    style={[styles.txtinput_date, { width: '50%', marginRight: 5 }]}
                                    date={this.state.Hav_date} //initial date from state
                                    mode="date" //The enum of date, datetime and time
                                    placeholder={I18n.t("sel_date")}
                                    format="YYYY-MM-DD"
                                    minDate="2017-01-01"
                                    maxDate={this.state.date_max_fr}
                                    // maxDate={this.state.date_max_fr}
                                    //  androidMode="spinner"
                                    confirmBtnText="Confirm"
                                    cancelBtnText="Cancel"
                                    customStyles={{
                                        dateIcon: {
                                            position: "absolute",
                                            left: 0,
                                            top: 4,
                                            marginLeft: 10
                                        },
                                        dateInput: {
                                            borderColor: COLOR.PRIMARY,
                                            color: "#696969",
                                            borderWidth: 2,
                                            flex: 1,
                                            height: 50,
                                            justifyContent: "center",
                                            borderRadius: 8,
                                            marginLeft: -5,
                                            marginRight: -20
                                        },
                                        dateText: {
                                            color: "#696969",
                                        }
                                    }}
                                    onDateChange={(Hav_date) => {
                                        this.setState({ Hav_date: Hav_date, search: false });
                                    }}
                                />
                                <DatePicker
                                    style={[styles.txtinput_date, { width: '50%', marginLeft: 5 }]}
                                    date={this.state.Expect_date} //initial date from state
                                    mode="date" //The enum of date, datetime and time
                                    placeholder={I18n.t("sel_date")}
                                    format="YYYY-MM-DD"
                                    minDate="2017-01-01"
                                    maxDate={this.state.date_max_fr}
                                    // maxDate={this.state.date_max_fr}
                                    // androidMode="spinner"
                                    confirmBtnText="Confirm"
                                    cancelBtnText="Cancel"
                                    customStyles={{
                                        dateIcon: {
                                            position: "absolute",
                                            left: 0,
                                            top: 4,
                                            marginLeft: 10
                                        },
                                        dateInput: {
                                            borderColor: COLOR.PRIMARY,
                                            color: "#696969",
                                            borderWidth: 2,
                                            flex: 1,
                                            height: 50,
                                            justifyContent: "center",
                                            borderRadius: 8,
                                            marginLeft: -5,
                                            marginRight: -20
                                        },
                                        dateText: {
                                            color: "#696969",
                                        }
                                    }}
                                    onDateChange={(Expect_date) => {
                                        this.setState({ Expect_date: Expect_date, search: false });
                                    }}
                                />
                            </View>

                            <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', flexWrap: "wrap", marginLeft: '2%', marginTop: '3%', flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <CheckBox
                                        tintColors={{ true: COLOR.PRIMARY }}
                                        value={this.state.checked}
                                        style={{ width: 20, height: 20, marginRight: 4 }}
                                        boxType={'square'}
                                        onCheckColor={COLOR.PRIMARY}
                                        onTintColor={COLOR.PRIMARY}
                                        onValueChange={() => {
                                            this.setState(prevstate => (
                                                {
                                                    checked: !prevstate.checked
                                                }
                                            ))
                                            this.toggle();
                                        }}
                                    />
                                    <Text style={[styles.textitem]}>{I18n.t("hav")}</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <CheckBox
                                        tintColors={{ true: COLOR.PRIMARY }}
                                        value={this.state.checked1}
                                        style={{ width: 20, height: 20, marginRight: 4 }}
                                        boxType={'square'}
                                        onCheckColor={COLOR.PRIMARY}
                                        onTintColor={COLOR.PRIMARY}
                                        onValueChange={() => {
                                            this.setState(prevstate => (
                                                {
                                                    BarrelsStatus: !prevstate.checked1,
                                                    checked1: !prevstate.checked1
                                                }
                                            ))
                                            this.toggle1();
                                        }}
                                    />
                                    <Text style={[styles.textitem]}>{I18n.t("chop")}</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <CheckBox
                                        tintColors={{ true: COLOR.PRIMARY }}
                                        value={this.state.checked2}
                                        style={{ width: 20, height: 20, marginRight: 4 }}
                                        boxType={'square'}
                                        onCheckColor={COLOR.PRIMARY}
                                        onTintColor={COLOR.PRIMARY}
                                        onValueChange={() => {
                                            this.setState(prevstate => (
                                                {
                                                    BarrelsStatus: !prevstate.checked2,
                                                    checked2: !prevstate.checked2
                                                }
                                            ))
                                            this.toggle2();
                                        }}
                                    />
                                    <Text style={[styles.textitem]}>{I18n.t("lod")}</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <CheckBox
                                        tintColors={{ true: COLOR.PRIMARY }}
                                        value={this.state.checked3}
                                        style={{ width: 20, height: 20, marginRight: 4 }}
                                        boxType={'square'}
                                        onCheckColor={COLOR.PRIMARY}
                                        onTintColor={COLOR.PRIMARY}
                                        onValueChange={() => {
                                            this.setState(prevstate => (
                                                {
                                                    BarrelsStatus: !prevstate.checked3,
                                                    checked3: !prevstate.checked3
                                                }
                                            ))
                                            this.toggle3();
                                        }}
                                    />
                                    <Text style={[styles.textitem]}>{I18n.t("tra")}</Text>
                                </View>
                            </View>
                            <Text style={styles.textitem}>{I18n.t("sel_img")}</Text>
                            <View style={{ flexDirection: "row", flexWrap: 'wrap' }} key={this.state.img_key}>
                
                {this.state.images_up ? this.state.images_up.map(i => <TouchableOpacity
                  onPress={() => this.showActionSheet()}
                  key={i.uri}
                  >
                  <Icon 
                  name="md-close" 
                  
                  onPress={() => this.delimg_(i.name)}
                  style={{
                      position: 'absolute',
                      left: 8,
                      right: 0,
                      top: 0,
                      bottom: 0
                    }}/>
                    <Image style={styles.ImageContainerView_ad_view} source={i} />
                 {/* onPress={this.clickHead}
                 onPress={this.selectPhotoTapped.bind(this)} */}
                
                </TouchableOpacity>):null }
               
                  </View>
                  <View>
                    {/* {this.state.imgcont_up_> 5 ?(null): */}
                 <TouchableOpacity
                  onPress={() => this.showActionSheet()}
                  style={styles.ImageContainerUpl_ad_}
                // onPress={this.clickHead}
                // onPress={this.selectPhotoTapped.bind(this)}
                 >
                    <View style={styles.ImageContainerUpl_ad_}>

                      {this.state.imgcont_upld === 1 || this.state.ImageSource === null ? <Text style={styles.textitem_img_u}>{I18n.t("sel_img")}</Text> :
                        <Image style={styles.ImageContainerUpl_ad_} source={this.state.ImageSource} />
                      }

                    </View>
                  </TouchableOpacity>
                  {/* } */}
                  </View>   
                            <View>
                                <Text style={styles.textitem}>{I18n.t("comments")}</Text>
                                <TextInput
                                    multiline={true}
                                    blurOnSubmit={false}
                                    placeholder={I18n.t("comments")}
                                    onChangeText={Comments => this.setState({ Comments })}
                                    placeholderTextColor="#6F6E6E"
                                    style={[styles.txtinput, { height: 100 }]}
                                    value={this.state.Comments}
                                ></TextInput>
                            </View>

                            {/* <View style={{ flexDirection: 'row' }}>
                            <Text style={[styles.textitem, { width: '33.333%' }]}>{I18n.t("packaging")} *</Text>
                            <Text style={[styles.textitem, { width: '46.333%' }]}>{I18n.t("qty_kg")} *</Text>
                            <Text style={[styles.textitem, { width: '20.333%' }]}>{I18n.t("no_pax")}</Text>
                        </View> */}

                            {/* <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: '2%', flexDirection: 'row' }}>
                            <View style={{ width: '30%', flexDirection: 'row' }}>
                                <CheckBox
                                    tintColors={{ true: COLOR.PRIMARY }}
                                    value={this.state.checked}
                                    onChange={() => this.setState({
                                        BarrelsStatus: !this.state.checked,
                                        CB_toggle: this.toggle(),
                                        checked: !this.state.checked,
                                    })}
                                />
                                <Text style={[styles.textitem]}>{I18n.t("barrels")}</Text>
                            </View>

                            <TextInput
                                placeholder={I18n.t("qty_kg")}
                                placeholderTextColor="#6F6E6E"
                                keyboardType="numeric"
                                maxLength={7}
                                onChangeText={quan_brl => this.setState({ quan_brl })}
                                value={this.state.quan_brl}
                                style={[styles.textbox1, { width: '40%' }]}
                                editable={this.state.BarrelsStatus}>
                            </TextInput>
                            <TextInput
                                placeholder={I18n.t("no_pax")}
                                placeholderTextColor="#6F6E6E"
                                keyboardType="numeric"
                                maxLength={7}
                                onChangeText={no_ofnullbox2, { width: '10%' }]}
                                editable={this.state.BarrelsStatus}>
                            </TextInput>
                        </View> */}
                            {/* <View>

                            <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: '2%', flexDirection: 'row' }}>
                                <View style={{ width: '30%', flexDirection: 'row' }}>
                                    <CheckBox
                                        tintColors={{ true: COLOR.PRIMARY }}
                                        value={this.state.checked1}
                                        onChange={() => this.setState({
                                            BaleStatus: !this.state.checked1,
                                            CB1_toggle: this.toggle1(),
                                            checked1: !this.state.checked1
                                        })}
                                    />
                                    <Text style={[styles.textitem]}>{I18n.t("bale")}</Text>
                                </View>
                                <TextInput
                                    placeholder={I18n.t("qty_kg")}
                                    placeholderTextColor="#6F6E6E"
                                    keyboardType="numeric"
                                    maxLength={7}
                                    onChangeText={quan_bale => this.setState({ quan_bale })}
                                    value={this.state.quan_bale}
                                    style={[styles.textbox1, { width: '40%' }]}
                                    editable={this.state.BaleStatus}
                                >
                                </TextInput>
                                <TextInput
                                    placeholder={I18n.t("no_pax")}
                                    placeholderTextColor="#6F6E6E"
                                    keyboardType="numeric"
                                    maxLength={7}
                                    onChangeText={no_of_bale => this.setState({ no_of_bale })}
                                    value={this.state.no_of_bale}
                                    style={[styles.textbox2, { width: '10%' }]}
                                    editable={this.state.BaleStatus}>
                                </TextInput>
                            </View>

                            <View style={{ alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: '2%', flexDirection: 'row' }}>
                                <View style={{ width: '30%', flexDirection: 'row' }}>
                                    <CheckBox
                                        tintColors={{ true: COLOR.PRIMARY }}
                                        value={this.state.checked2}
                                        onChange={() => this.setState({
                                            PolytheneStatus: !this.state.checked2,
                                            CB2_toggle: this.toggle2(),
                                            checked2: !this.state.checked2
                                        })}
                                    />
                                    <Text style={[styles.textitem]}>{I18n.t("polythene")}</Text>
                                </View>
                                <TextInput
                                    placeholder={I18n.t("qty_kg")}
                                    placeholderTextColor="#6F6E6E"
                                    keyboardType="numeric"
                                    maxLength={7}
                                    onChangeText={quan_pb => this.setState({ quan_pb })}
                                    value={this.state.quan_pb}
                                    style={[styles.textbox1, { width: '40%' }]}
                                    editable={this.state.PolytheneStatus}>
                                </TextInput>
                                <TextInput
                                    placeholder={I18n.t("no_pax")}
                                    placeholderTextColor="#6F6E6E"
                                    keyboardType="numeric"
                                    maxLength={7}
                                    onChangeText={no_of_pb => this.setState({ no_of_pb })}
                                    value={this.state.no_of_pb}
                                    style={[styles.textbox2, { width: '10%' }]}
                                    editable={this.state.PolytheneStatus}>
                                </TextInput>
                            </View>

                            
                        </View> */}

                            <View style={styles.ClickYes}>
                                <Text style={styles.textitem}>{I18n.t("ad_feed_text")} </Text>
                                <TouchableOpacity onPress={this.SubmitFunctionYes}><Text style={[styles.textitem, { marginLeft: -18, color: 'orange' }]} >{I18n.t("yes")}</Text></TouchableOpacity>
                            </View>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
                                <View style={{ justifyContent: 'flex-start', }}>
                                    {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionPre}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("previous_btn")}</Text></TouchableOpacity> : null}
                                </View>
                                {/* <View style={{ justifyContent: 'flex-start', }}>
                {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionCreateNew}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("new")}</Text></TouchableOpacity> : null}
              </View> */}
                                <View style={{ justifyContent: 'flex-start', }}>
                                    {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionNxt}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("next_btn")}</Text></TouchableOpacity> : null}
                                </View>
                            </View>
                            <TouchableOpacity
                                style={styles.AllBtn}
                                onPress={e => { this.SubmitFunctionNo(e); }}
                            >
                                <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
                            </TouchableOpacity>
                            {this.state.seq_no !== null ? <TouchableOpacity
                                style={[styles.AllBtn, { marginTop: 5 }]}
                                onPress={this.SubmitFunctionUpdate}
                            >
                                <Text style={styles.btn_txt}>{I18n.t("update")}</Text>
                            </TouchableOpacity> : null}
                            {this.state.seq_no !== null ? <TouchableOpacity
                                style={[styles.AllBtn, { marginTop: 5 }]}
                                onPress={this.SubmitFunctionDelete}
                            >
                                <Text style={styles.btn_txt}>{I18n.t("delete")}</Text>
                            </TouchableOpacity> : null}

                            {/* <Text>{this.state.Ad_type} = Ad_type</Text>
                        <Text>{this.state.Adid_Fod} = Adid_Fod</Text>
                        <Text>{this.state.DayFod} = DayFod</Text>
                        <Text>{this.state.row_no} = RowNoFod</Text>
                        <Text>{this.state.seq_no} = seq_no</Text>
                        <Text>{this.state.FeedRow_0_Fod} = packaging 0</Text>
                        <Text>{this.state.FeedRow_1_Fod} = packaging 1</Text>
                        <Text>{this.state.FeedRow_2_Fod} = packaging 2</Text>
                        <Text>{this.state.Lang} = Lang </Text> */}
                        </View>
                        <ActionSheet
                            ref={o => this.ActionSheet = o}
                            title={'Add Photos'}
                            options={['Gallery', 'Camera', 'Cancel']}
                            cancelButtonIndex={2}
                            onPress={(index) => {
                                if (index === 0) {
                                    this.chooseImageFromPicker()
                                } else if (index === 1) {
                                    this.takeImageFromCamera()
                                }
                            }}
                        />
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        );
    }
}

export default SaleAdFodder;
