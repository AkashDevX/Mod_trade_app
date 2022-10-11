import { Alert, BackHandler, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import React, { Component } from "react";

import { APIUrl } from '../../api/APIUrl';
import I18n from "react-native-i18n";
import Icon from 'react-native-vector-icons/Ionicons';
import Loader from '../Loader';
import RNPickerSelect from 'react-native-picker-select';
import { localstor } from '../LocalStore';
import { pickerSelectStyles } from '../../styles/SharedStyles';
import styles from "../../styles/Styles";

class BuyAdEqupment extends Component {
    constructor(props) {
        super(props);
        this.state = {

            PickerHolder: { 
            'ad_duration': [{ id: '', value: 'Select' }], 
            'equip_cat': [{ id: '', value: 'Select' }], 
            'equ_subcat':[{ id: '', value: 'Select' }], 
            'feed_subcat':[{ id: '', value: 'Select' }],
            'ferti_subcat':[{ id: '', value: 'Select' }],
            'othr_subcat':[{ id: '', value: 'Select' }],
            'pha_subcat':[{ id: '', value: 'Select' }]

        },
            Token: null,
            isLogin: false,
            isLoading: true,
            per: false,
            Adid_Equ_P: null,
            row_no: null,
            seq_no: null,
            Ad_type: 'BUYER',
            DayEqu_P: null,
            Pro_Ser_type: 'EQU',
            uniqueValue: 0,
            Comments: '',
            Ad_Title_P: null,
            Lang: null,
        };
    }

    SubmitFunctionYes = () => {

        const { Ad_type } = this.state;
        const { DayEqu_P } = this.state;
        const { Pro_Ser_type } = this.state;
        const { Adid_Equ_P } = this.state;
        const { Equ_PCat } = this.state;
        const { Equ_psub } = this.state;
        const { no_of_units } = this.state;
        const { item_descr } =this.state;
        const { unit_equ } =this.state;
        const { brand_nam } = this.state;
        const {price_ } =this.state;
        const { Comments } = this.state;
        const { Ad_Title_P } = this.state;


        console.log("Ad_type :" + Ad_type);
        console.log("DayEqu_P :" + DayEqu_P);
        console.log("Pro_Ser_type :" + Pro_Ser_type);
        console.log("Adid_Equ_P :" + Adid_Equ_P);
        console.log("Equ_PCat :" + Equ_PCat);
        console.log("Equ_PCat :" + Equ_psub);
        console.log("no_of_units :" + no_of_units);
        console.log("unit_equ:" +unit_equ);
        console.log("item_descr:"+item_descr);
        console.log("brand_name :"+brand_nam);
        console.log("price_:"+price_);
        console.log("Comments :" + Comments);
        console.log("Ad_Title_P :" + Ad_Title_P);


        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/equp_adsave", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                advert_type: Ad_type,
                advert_duration: DayEqu_P,
                prodsvc_id: Pro_Ser_type,
                advert_id: Adid_Equ_P,
                title: Ad_Title_P,
                category_details:
                {
                    equip_catid: Equ_PCat,
                    equip_subcatid: Equ_psub,
                    equip_qty: no_of_units,
                    equip_unit:unit_equ,
                    equip_desc:item_descr,
                    brand_name:brand_nam,
                    equip_price:price_,
                    equip_comments: Comments
                }
            })
            
        })
            .then((returnValue) => returnValue.json())
            .then(response => response.json())
            .then(responseJson => {
                if (
                    responseJson.success == true
                ) {
                    this.setState({
                    });
                    this.saveDayEqu_P(this.state.DayEqu_P);
                    this.saveTitleEqu_P(this.state.Ad_Title_P);
                    this.saveAdid_Equ_P(responseJson.data.advert_id.advert_id);
                    this.saveRowNoEqu_P(responseJson.data.equipment_row);
                    this.saveSeqNoEqu_P(responseJson.data.craetd_category_seq + 1);
                    Alert.alert(responseJson.message);
                    this.props.navigation.goBack();
                    this.props.navigation.push("BuyAdEqupment");
                    Keyboard.dismiss();
                } else {
                    if (responseJson.errors.advert_type) {
                        Alert.alert(responseJson.errors.advert_type.toString());

                    } else if (responseJson.errors.advert_duration) {
                        Alert.alert(responseJson.errors.advert_duration.toString());

                    } else if (responseJson.errors.title) {
                        Alert.alert(responseJson.errors.title.toString());

                    } else if (responseJson.errors.prodsvc_id) {
                        Alert.alert(responseJson.errors.prodsvc_id.toString());

                    }
                    else if (responseJson.errors.category_details.equip_catid) {
                        Alert.alert(responseJson.errors.category_details.equip_catid.toString());

                    }
                    else if (responseJson.errors.category_details.equip_qty) {
                        Alert.alert(responseJson.errors.category_details.equip_qty.toString());

                    }
                    else if (responseJson.errors.category_details.equip_price) {
                        Alert.alert(responseJson.errors.category_details.equip_price.toString());

                    }
                    else {
                        Alert.alert(I18n.t("alrt_req_fied"));
                    }
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionCreateNew = () => {
        this.props.navigation.goBack();
        this.props.navigation.push('BuyAdEqupment');
    }

    SubmitFunctionNo = (e) => {


        const { Ad_type } = this.state;
        const { DayEqu_P } = this.state;
        const { Pro_Ser_type } = this.state;
        const { Adid_Equ_P } = this.state;
        const { Equ_PCat } = this.state;
        const { Equ_psub } = this.state;
        const { no_of_units } = this.state;
        const { item_descr } =this.state;
        const { unit_equ } =this.state;
        const { brand_nam }=this.state;
        const { price_ }=this.state;
        const { Comments } = this.state;
        const { Ad_Title_P } = this.state;

        console.log("SubmitFunctionNo **");
        console.log("Ad_type :" + Ad_type);
        console.log("DayEqu_P :" + DayEqu_P);
        console.log("Pro_Ser_type :" + Pro_Ser_type);
        console.log("Adid_Equ_P :" + Adid_Equ_P);
        console.log("Equ_PCat :" + Equ_PCat);
        console.log("no_of_units :" + no_of_units);
        console.log("item_descr:"+item_descr);
        console.log("unit_equ:"+unit_equ);
        console.log("brand_name :"+brand_nam);
        console.log("price_:"+price_);
        console.log("Comments :" + Comments);
        console.log("Ad_Title_P :" + Ad_Title_P);

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/equp_adsave", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                advert_type: Ad_type,
                advert_duration: DayEqu_P,
                prodsvc_id: Pro_Ser_type,
                advert_id: Adid_Equ_P,
                title: Ad_Title_P,
                category_details:
                {
                    equip_catid: Equ_PCat,
                    equip_subcatid: Equ_psub,
                    equip_qty: no_of_units,
                    equip_desc: item_descr,
                    equip_unit:unit_equ,
                    brand_name:brand_nam,
                    equip_price:price_,
                    equip_comments: Comments
                }
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (
                    responseJson.success == true
                ) {
                    this.setState({
                        per: true
                    });
                    this.removeAdid_Equ_P(e);
                    this.removeSeqNoEqu_P(e);
                    this.removeRowNoEqu_P(e);
                    this.removeDayEqu_P(e);
                    this.removeTitleEqu_P(e);

                    Alert.alert(responseJson.message);
                    this.props.navigation.goBack();
                    this.props.navigation.push("MainScreen");
                    Keyboard.dismiss();
                } else {
                    if (responseJson.errors.advert_type) {
                        Alert.alert(
                            responseJson.errors.advert_type.toString()
                        );
                    } else if (responseJson.errors.title) {
                        Alert.alert(
                            responseJson.errors.title.toString()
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
                    else if (responseJson.errors.category_details.equip_catid) {
                        Alert.alert(
                            responseJson.errors.category_details.equip_catid.toString()
                        );
                    }
                    else if (responseJson.errors.category_details.equip_qty) {
                        Alert.alert(
                            responseJson.errors.category_details.equip_qty.toString()
                        );
                    }
                    else if (responseJson.errors.category_details.equip_price) {
                        Alert.alert(
                            responseJson.errors.category_details.equip_price.toString()
                        );
                    }
                    else {
                        Alert.alert(I18n.t("alrt_req_fied"));
                    }
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionPre = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Ad_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/pre_equip_load", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                equip_purch_rowno: row_no,
                category_seq: seq_no,
                advert_type: Ad_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {
                    this.setState({
                        PreHolder: responseJson.data,

                        Equ_PCat: responseJson.data.equip_catid,
                        no_of_units: responseJson.data.equip_qty.toString(),
                        unit_equ:responseJson.data.equip_unit,
                        item_descr:responseJson.data.equip_desc,
                        brand_nam:responseJson.data.brand_name,
                        price_:responseJson.data.equip_price,
                        Comments: responseJson.data.equip_purch_comments,

                    });

                    Alert.alert(responseJson.message);
                    this.saveSeqNoEqu_P(responseJson.data.seq_no);
                    this.receiveSeqNoEqu_P();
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
        const { Ad_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_equip_load", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                equip_purch_rowno: row_no,
                category_seq: seq_no,
                advert_type: Ad_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {
                    this.setState({
                        PreHolder: responseJson.data,
                        Equ_PCat: responseJson.data.equip_catid,
                        no_of_units: responseJson.data.equip_qty.toString(),
                        unit_equ:responseJson.data.equip_unit,
                        item_descr:responseJson.data.equip_desc,
                        brand_nam:responseJson.data.brand_name,
                        price_:responseJson.data.equip_price,
                        Comments: responseJson.data.equip_purch_comments,

                    });
                    this.saveSeqNoEqu_P(responseJson.data.seq_no);
                    this.receiveSeqNoEqu_P();
                    Alert.alert(responseJson.message);
                    Keyboard.dismiss();
                } else {
                    this.saveSeqNoEqu_P(seq_no + 1);
                    this.receiveSeqNoEqu_P();
                    this.props.navigation.goBack();
                    this.props.navigation.push("BuyAdEqupment");
                    Alert.alert(responseJson.message);
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionUpdate = () => {

        const { Ad_type } = this.state;
        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Adid_Equ_P } = this.state;
        const { Equ_PCat } = this.state;
        const { no_of_units } = this.state;
        const { item_descr } =this.state;
        const { unit_equ }=this.state;
        const{brand_nam}=this.state;
        const { Comments } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_equip_cate", {
            method: "PUT",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({

                advert_type: Ad_type,
                advert_id: Adid_Equ_P,
                equipment_row: row_no,
                category_details:
                {
                    category_seq: seq_no,
                    equip_catid: Equ_PCat,
                    equip_qty: no_of_units,
                    equip_desc:item_descr,
                    equip_unit:unit_equ,
                    brand_name:brand_nam,
                    equip_price:price_,
                    equip_comments: Comments
                }
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                console.log(responseJson)
                if (
                    responseJson.success == true
                ) {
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

    SubmitFunctionNextForUpdate = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Ad_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_equip_load", {
            method: "POST",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                equip_purch_rowno: row_no,
                category_seq: seq_no,
                advert_type: Ad_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {
                    this.setState({
                        PreHolder: responseJson.data,
                        Equ_PCat: responseJson.data.equip_catid,
                        no_of_units: responseJson.data.equip_qty.toString(),
                        unit_equ:responseJson.data.equip_unit,
                        item_descr:responseJson.data.equip_desc,
                        brand_nam:responseJson.data.brand_name,
                        price_:responseJson.data.equip_price,
                        Comments: responseJson.data.equip_purch_comments,

                    });
                    this.saveSeqNoEqu_P(responseJson.data.seq_no);
                    this.receiveSeqNoEqu_P();
                    Keyboard.dismiss();
                } else {
                    this.saveSeqNoEqu_P(seq_no + 1);
                    this.receiveSeqNoEqu_P();
                    this.props.navigation.goBack();
                    this.props.navigation.push("BuyAdEqupment");
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    SubmitFunctionDelete = () => {

        const { row_no } = this.state;
        const { seq_no } = this.state;
        const { Ad_type } = this.state;

        fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/delete_equip_cate", {
            method: "DELETE",
            headers: {
                Authorization: "Bearer" + " " + this.state.Token,
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                equip_purch_rowno: row_no,
                seq_no: seq_no,
                advert_type: Ad_type
            })
        })
            .then(response => response.json())
            .then(responseJson => {
                if (responseJson.success == true) {
                    this.saveSeqNoEqu_P(seq_no);
                    this.receiveSeqNoEqu_P();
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

    getPickerElement = () => {

        if (this.state.Token !== null) {

            fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/dpdwn_equip_ad", {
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

    saveAdid_Equ_P(Adid_Equ_P) {
        localstor.saveItem("Adid_Equ_P", Adid_Equ_P);
    }
    saveRowNoEqu_P(RowNoEqu_P) {
        localstor.saveItem("RowNoEqu_P", RowNoEqu_P);
    }
    saveSeqNoEqu_P(SeqNoEqu_P) {
        localstor.saveItem("SeqNoEqu_P", SeqNoEqu_P);
    }
    saveDayEqu_P(DayEqu_P) {
        localstor.saveItem("DayEqu_P", DayEqu_P);
    }
    saveLang(Sellang) {
        localstor.saveItem('SelLang', Sellang);
    }
    saveTitleEqu_P(TitleEqu_P) {
        localstor.saveItem("TitleEqu_P", TitleEqu_P);
    }

    receiveDayEqu_P() {
        localstor.retrieveItem("DayEqu_P").then(result => {
            if (result !== null) {
                this.setState({ DayEqu_P: result });
            } else {
            }
        });
    }
    receiveAdid_Equ_P() {
        localstor.retrieveItem("Adid_Equ_P").then(result => {
            if (result !== null) {
                this.setState({ Adid_Equ_P: result });
            } else {
            }
        });
    }
    receiveRowNoEqu_P() {
        localstor.retrieveItem("RowNoEqu_P").then(result => {
            if (result !== null) {
                this.setState({ row_no: result });
            } else {
            }
        });
    }
    receiveSeqNoEqu_P() {
        localstor.retrieveItem("SeqNoEqu_P").then(result => {
            if (result !== null) {
                this.setState({ seq_no: result });
            } else {
            }
        });
    }

    receiveTitleEqu_P() {
        localstor.retrieveItem("TitleEqu_P").then(result => {
            if (result !== null) {
                this.setState({ Ad_Title_P: result });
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


    removeDayEqu_P(e) {
        e.preventDefault();
        localstor.removeItem('DayEqu_P');
    }
    removeAdid_Equ_P(e) {
        e.preventDefault();
        localstor.removeItem('Adid_Equ_P');
    }
    removeRowNoEqu_P(e) {
        e.preventDefault();
        localstor.removeItem('RowNoEqu_P');
    }
    removeSeqNoEqu_P(e) {
        e.preventDefault();
        localstor.removeItem('SeqNoEqu_P');
    }
    removeTitleEqu_P(e) {
        e.preventDefault();
        localstor.removeItem('TitleEqu_P');
    }



    componentDidMount() {

        const { navigation } = this.props;
        this.focusListener = navigation.addListener("didFocus", () => {
            this.setState(({ uniqueValue }) => ({
                uniqueValue: uniqueValue + 1
            }));
            this.setState({
                isLoading: true,
                DayEqu_P: "",
                Equ_PCat: "",
                no_of_units: "",
                price_:"",
                brand_nam:"",
                Comments: "",
                Ad_Title_P: ""
            });
            this.ShowAlertWithDelay();
            this.receiveLang();
            this.receiveToken();
            this.receiveAdid_Equ_P();
            this.receiveSeqNoEqu_P();
            this.receiveRowNoEqu_P();
            this.receiveDayEqu_P();
            this.receiveTitleEqu_P();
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

    focusNextField = nextField => {
        this.refs[nextField].focus();
    };

    ShowAlertWithDelay = () => {
        setTimeout(() => {
            this.getPickerElement();
            this.setState({ isLoading: false });
        }, 2000);
    };
    render() {
        const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
        return (
            <SafeAreaView>
                <Loader isLoading={this.state.isLoading} />
                <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
                    keyboardVerticalOffset={keyboardVerticalOffset}>
                    <ScrollView keyboardShouldPersistTaps={'handled'}>
                        <View style={styles.mainScreenBox}>
                            <Text style={styles.title}>{I18n.t("b_equpment")}</Text>

                            {this.state.Adid_Equ_P !== null ? <View>
                                <Text style={styles.textitem}>{I18n.t("title")} : {this.state.Ad_Title_P}</Text>
                                <Text style={styles.textitem}>{I18n.t("day")} : {this.state.DayEqu_P} {I18n.t("month")}</Text>
                            </View> : null}

                            {this.state.Adid_Equ_P == null ? <View>
                                <Text style={styles.textitem}>{I18n.t("day")} *</Text>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["ad_duration"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ DayEqu_P: value })
                                        }
                                        value={this.state.DayEqu_P}
                                        ref={(el) => {
                                            this.durationPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View> : null}

                            {this.state.Adid_Equ_P == null ?
                                <View>
                                    <Text style={styles.textitem}>{I18n.t("title")} *</Text>
                                    <TextInput
                                        ref={'title'}
                                        returnKeyType='next'
                                        placeholder={I18n.t("title")}
                                        onChangeText={Ad_Title_P => this.setState({ Ad_Title_P })}
                                        placeholderTextColor="#6F6E6E"
                                        maxLength={100}
                                        style={styles.txtinput}
                                        value={this.state.Ad_Title_P}
                                    ></TextInput>
                                </View> : null}

                            <View>
                                <Text style={styles.textitem}>{I18n.t("equ_cate")} *</Text>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("equ_cate"), value: "" }}
                                        items={this.state.PickerHolder["equip_cat"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ Equ_PCat: value })
                                        }
                                        value={this.state.Equ_PCat}
                                        ref={(el) => {
                                            this.equipmentPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View>
                            {/* EQPMNT */}
                            {this.state.Equ_PCat == "EQPMNT" ? 
                            
                            <View>
                                <View style={{ flexDirection: "row" }}>
                               <Text style={[styles.textitem]}>
                                  {I18n.t("equ_sbcat")} * 
                              </Text>
                             </View>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["equ_subcat"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ Equ_psub: value })
                                        }
                                        value={this.state.Equ_psub}
                                        ref={(el) => {
                                            this.equipmentPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View>: null}
                            {/* feed */}
                            {this.state.Equ_PCat == "EQU_FEED" ? <View>
                            <View style={{ flexDirection: "row" }}>
                               <Text style={[styles.textitem]}>
                                  {I18n.t("equ_sbcat")}*
                              </Text>
                             </View>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["feed_subcat"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ Equ_psub: value })
                                        }
                                        value={this.state.Equ_psub}
                                        ref={(el) => {
                                            this.equipmentPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View>: null}

                            {/* fertilize */}
                            {this.state.Equ_PCat == "EQU_FERTI" ? <View>
                            <View style={{ flexDirection: "row" }}>
                               <Text style={[styles.textitem]}>
                                  {I18n.t("equ_sbcat")}*
                              </Text>
                             </View>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["ferti_subcat"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ Equ_psub: value })
                                        }
                                        value={this.state.Equ_psub}
                                        ref={(el) => {
                                            this.equipmentPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View>: null}

                            {/* others */}
                            {this.state.Equ_PCat == "EQU_OTHR" ? <View>
                            <View style={{ flexDirection: "row" }}>
                               <Text style={[styles.textitem]}>
                                  {I18n.t("equ_sbcat")}*
                              </Text>
                             </View>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["othr_subcat"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ Equ_psub: value })
                                        }
                                        value={this.state.Equ_psub}
                                        ref={(el) => {
                                            this.equipmentPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View>: null}
                            
                            {/* pharmct */}
                            {this.state.Equ_PCat == "EQU_PHAR"  ?  <View>
                            <View style={{ flexDirection: "row" }}>
                               <Text style={[styles.textitem]}>
                                  {I18n.t("equ_sbcat")}*
                              </Text>
                             </View>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["pha_subcat"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                                        onValueChange={(value) =>
                                            this.setState({ Equ_psub: value })
                                        }
                                        value={this.state.Equ_psub}
                                        ref={(el) => {
                                            this.equipmentPicker = el;
                                        }}
                                        InputAccessoryView={this.InputAccessoryView}
                                        useNativeAndroidPickerStyle={true}
                                        Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                                        style={{ ...pickerSelectStyles }}
                                    />
                                </View>
                            </View>: null}
                            <View>
                                <Text style={styles.textitem}>{I18n.t("item_desc")} </Text>
                                <TextInput
                                    ref={'item_desc'}
                                    returnKeyType='next'
                                    placeholder={I18n.t("item_desc")}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={25}
                                    onChangeText={item_descr => this.setState({ item_descr })}
                                    value={this.state.item_descr}
                                    style={styles.txtinput}
                                ></TextInput>
                            </View>  
                            <View>
                                <Text style={styles.textitem}>{I18n.t("unit")} </Text>
                                <TextInput
                                    ref={'unit'}
                                    returnKeyType='next'
                                    placeholder={I18n.t("unit")}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={25}
                                    onChangeText={unit_equ => this.setState({ unit_equ })}
                                    value={this.state.unit_equ}
                                    style={styles.txtinput}
                                ></TextInput>
                            </View>  
                            <View>
                                <Text style={styles.textitem}>{I18n.t("price")} </Text>
                                <TextInput
                                    ref={'price'}
                                    returnKeyType='next'
                                    keyboardType="numeric"
                                    placeholder={I18n.t("price")}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={25}
                                    onChangeText={price_ => this.setState({ price_ })}
                                    value={this.state.price_}
                                    style={styles.txtinput}
                                ></TextInput>
                            </View>                     
                            <View>
                                <Text style={styles.textitem}>{I18n.t("brand_name")} </Text>
                                <TextInput
                                    ref={'brand_name'}
                                    returnKeyType='next'
                                    placeholder={I18n.t("brand_name")}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={25}
                                    onChangeText={brand_nam => this.setState({ brand_nam })}
                                    value={this.state.brand_nam}
                                    style={styles.txtinput}
                                ></TextInput>
                            </View>                        
                            <View>
                                <Text style={styles.textitem}>{I18n.t("no_of_units")} *</Text>
                                <TextInput
                                    ref={'no_of_units'}
                                    returnKeyType='next'
                                    keyboardType="numeric"
                                    placeholder={I18n.t("no_of_units")}
                                    placeholderTextColor="#6F6E6E"
                                    maxLength={25}
                                    onChangeText={no_of_units => this.setState({ no_of_units })}
                                    value={this.state.no_of_units}
                                    style={styles.txtinput}
                                ></TextInput>
                            </View>

                            <View>
                                <Text style={styles.textitem}>{I18n.t("comments")}</Text>
                                <TextInput
                                    multiline={true}
                                    placeholder={I18n.t("comments")}
                                    onChangeText={Comments => this.setState({ Comments })}
                                    placeholderTextColor="#6F6E6E"
                                    style={[styles.txtinput, { height: 100 }]}
                                    value={this.state.Comments}
                                ></TextInput>
                            </View>

                            {/* <View style={styles.ClickYes}>
                                <Text style={styles.textitem}>{I18n.t("ad_equ_text")} </Text>
                                <TouchableOpacity onPress={this.SubmitFunctionYes}>
                                    <Text style=
                                    {[styles.textitem, { marginLeft: -18, color: 'orange' }]} >
                                        {I18n.t("yes")}
                                    </Text>
                                </TouchableOpacity>
                            </View> */}
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
                                <View style={{ justifyContent: 'flex-start', }}>
                                    {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionPre}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("previous_btn")}</Text></TouchableOpacity> : null}
                                </View>
                                <View style={{ justifyContent: 'flex-start', }}>
                                    {this.state.seq_no !== null ? <TouchableOpacity style={styles.btn_tran} onPress={this.SubmitFunctionNxt}><Text style={[styles.textitem, { color: 'orange' }]} >{I18n.t("next_btn")}</Text></TouchableOpacity> : null}
                                </View>
                            </View>
                            <TouchableOpacity
                                style={styles.AllBtn}
                                onPress={e => { this.SubmitFunctionNo(e) }}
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

                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        );
    }
}

export default BuyAdEqupment;
