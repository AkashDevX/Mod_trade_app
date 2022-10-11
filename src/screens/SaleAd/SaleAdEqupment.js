import { Alert, BackHandler, Image, Keyboard, KeyboardAvoidingView, NativeModules, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity,TouchableHighlight, View } from "react-native";
import React, { Component } from "react";

import { APIUrl } from '../../api/APIUrl';
import ActionSheet from 'react-native-actionsheet';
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

class SaleAdEqupment extends Component {
  constructor(props) {
    super(props);
    this.state = {

      PickerHolder: { 'ad_duration': [{ id: '', value: 'Select' }], 'equip_cat': [{ id: '', value: 'Select' }] },
      Token: null,
      isLogin: false,
      isLoading: true,
      per: false,
      Adid_equ: null,
      row_no: null,
      seq_no: null,
      Ad_type: 'SELLER',
      DayEqu: null,
      Pro_Ser_type: 'EQU',
      uniqueValue: 0,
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


  SubmitFunctionYes = () => {

    const { Ad_type } = this.state;
    const { DayEqu } = this.state;
    const { Pro_Ser_type } = this.state;
    const { Adid_equ } = this.state;
    const { Equ_psub } = this.state;
    const { EquCat } = this.state;
    const { no_of_units } = this.state;
    const { pirce_per_equ } = this.state;
    const {unit_}=this.state;
    const {itm_desc}=this.state;

    const { Comments } = this.state;
    const { Ad_Title } = this.state;
    const { B_name } = this.state;
    const { images_up } = this.state;
    const adID = Adid_equ ? Adid_equ : ''

    const form = new FormData();

    form.append('advert_type', Ad_type)
    form.append('advert_duration', DayEqu)
    form.append('prodsvc_id', Pro_Ser_type)
    form.append('advert_id', adID)
    form.append('title', Ad_Title)
    form.append('equip_unit', unit_)
    form.append('equip_desc', itm_desc)
    form.append('category_details[equip_catid]', Equ_psub)
    form.append('category_details[equip_subcatid]', Equ_psub)
    form.append('category_details[brand_name]', B_name)
    form.append('category_details[equip_qty]', no_of_units)
    form.append('category_details[equip_comments]', Comments)
    form.append('category_details[equip_price]', pirce_per_equ)
    if (images_up !== null) {
      var cart = {};
      images_up.map(function (myObj) {
        cart = myObj
        form.append("category_details[images][]", cart);
      });
    }

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/equp_adsave", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "multipart/form-data",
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
          this.saveDayEqu(this.state.DayEqu);
          this.saveTitleEqu(this.state.Ad_Title);
          this.saveAdid_equ(responseJson.data.advert_id.advert_id);
          this.saveRowNoEqu(responseJson.data.equipment_row);
          this.saveSeqNoEqu(responseJson.data.craetd_category_seq + 1);
          this.displayAlert(responseJson.message);
          this.props.navigation.goBack();
          this.props.navigation.push("SaleAdEqupment");
          Keyboard.dismiss();
        } else {
          if (responseJson.errors.advert_type) {
            this.displayAlert(

              responseJson.errors.advert_type.toString()
            );
          } else if (responseJson.errors.advert_duration) {
            this.displayAlert(

              responseJson.errors.advert_duration.toString()
            );
          } else if (responseJson.errors.title) {
            this.displayAlert(

              responseJson.errors.title.toString()
            );
          } else if (responseJson.errors.prodsvc_id) {
            this.displayAlert(

              responseJson.errors.prodsvc_id.toString()
            );
          }
          else if (responseJson.errors.category_details.equip_catid) {
            this.displayAlert(

              responseJson.errors.category_details.equip_catid.toString()
            );
          }
          else if (responseJson.errors.category_details.brand_name) {
            this.displayAlert(

              responseJson.errors.category_details.brand_name.toString()
            );
          }
          else if (responseJson.errors.category_details.equip_qty) {
            this.displayAlert(

              responseJson.errors.category_details.equip_qty.toString()
            );
          }
          else if (responseJson.errors.category_details.equip_price) {
            this.displayAlert(

              responseJson.errors.category_details.equip_price.toString()
            );
          }
          else if(responseJson.errors.category_details.images){
            this.displayAlert("image amount should be 3 ");
          }
          else {
            if(images_up.length > 3){

              this.displayAlert(I18n.t("alrt_Image_max"));
              //  this.displayAlert("alrt_Image_max");
              
              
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
    const { DayEqu } = this.state;
    const { Pro_Ser_type } = this.state;
    const { Adid_equ } = this.state;
    const { EquCat } = this.state;
    const { Equ_psub } = this.state;
    const { no_of_units } = this.state;
    const {unit_}=this.state;
    const {itm_desc}=this.state;
    const { pirce_per_equ } = this.state;
    const { Comments } = this.state;
    const { Ad_Title } = this.state;
    const { B_name } = this.state;
    const { images_up } = this.state;
    const adID = Adid_equ ? Adid_equ : ''

    const form = new FormData();

    form.append('advert_type', Ad_type)
    form.append('advert_duration', DayEqu)
    form.append('prodsvc_id', Pro_Ser_type)
    form.append('advert_id', adID)
    form.append('title', Ad_Title)
    form.append('category_details[equip_catid]', EquCat)
    
    form.append('equip_unit', unit_)
    form.append('equip_desc', itm_desc)
    form.append('category_details[equip_catid]', Equ_psub)

    form.append('category_details[brand_name]', B_name)
    
    form.append('category_details[equip_qty]', no_of_units)
    form.append('category_details[equip_comments]', Comments)
    form.append('category_details[equip_price]', pirce_per_equ)
    if (images_up !== null) {
      var cart = {};
      images_up.map(function (myObj) {
        cart = myObj
        form.append("category_details[images][]", cart);
      });
    }

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/equp_adsave", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "multipart/form-data",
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
          this.removeAdid_equ(e);
          this.removeSeqNoEqu(e);
          this.removeRowNoEqu(e);
          this.removeDayEqu(e);
          this.removeTitleEqu(e);

          this.displayAlert(responseJson.message);
          this.props.navigation.goBack();
          this.props.navigation.push("MainScreen");
          Keyboard.dismiss();
        }
        else {
          if (responseJson.errors.advert_type) {
            this.displayAlert(

              responseJson.errors.advert_type.toString()
            );
          } else if (responseJson.errors.advert_duration) {
            this.displayAlert(

              responseJson.errors.advert_duration.toString()
            );
          } else if (responseJson.errors.title) {
            this.displayAlert(

              responseJson.errors.title.toString()
            );
          } else if (responseJson.errors.prodsvc_id) {
            this.displayAlert(

              responseJson.errors.prodsvc_id.toString()
            );
          }
          else if (responseJson.errors.category_details.equip_catid) {
            this.displayAlert(

              responseJson.errors.category_details.equip_catid.toString()
            );
          }
          else if (responseJson.errors.category_details.brand_name) {
            this.displayAlert(

              responseJson.errors.category_details.brand_name.toString()
            );
          }
          else if (responseJson.errors.category_details.equip_qty) {
            this.displayAlert(

              responseJson.errors.category_details.equip_qty.toString()
            );
          }
          else if (responseJson.errors.category_details.equip_price) {
            this.displayAlert(

              responseJson.errors.category_details.equip_price.toString()
            );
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
        equipment_sale_row: row_no,
        category_seq: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.setState({
            PreHolder: responseJson.data,

            EquCat: responseJson.data.equip_catid,
            B_name: responseJson.data.brand_name,
            no_of_units: responseJson.data.equip_qty.toString(),
            pirce_per_equ: responseJson.data.equip_price,
            Comments: responseJson.data.equip_comments,

          });

          this.displayAlert(responseJson.message);
          this.saveSeqNoEqu(responseJson.data.seq_no);
          this.receiveSeqNoEqu();
          Keyboard.dismiss();
        } else {
          this.displayAlert(responseJson.message);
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
        equipment_sale_row: row_no,
        category_seq: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.setState({
            PreHolder: responseJson.data,
            EquCat: responseJson.data.equip_catid,
            B_name: responseJson.data.brand_name,
            no_of_units: responseJson.data.equip_qty.toString(),
            pirce_per_equ: responseJson.data.equip_price,
            Comments: responseJson.data.equip_comments,

          });
          this.saveSeqNoEqu(responseJson.data.seq_no);
          this.receiveSeqNoEqu();
          this.displayAlert(responseJson.message);
          Keyboard.dismiss();
        } else {
          this.saveSeqNoEqu(seq_no + 1);
          this.receiveSeqNoEqu();
          this.props.navigation.goBack();
          this.props.navigation.push("SaleAdEqupment");
          this.displayAlert(responseJson.message);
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
    const { Adid_equ } = this.state;
    const { EquCat } = this.state;
    const { no_of_units } = this.state;
    const { pirce_per_equ } = this.state;
    const { Comments } = this.state;
    const { B_name } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_equip_cate", {
      method: "PUT",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({

        advert_type: Ad_type,
        advert_id: Adid_equ,
        equipment_row: row_no,
        category_details:
        {
          category_seq: seq_no,
          equip_catid: EquCat,
          brand_name: B_name,
          equip_qty: no_of_units,
          equip_comments: Comments,
          equip_price: pirce_per_equ
        }
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        console.log(responseJson)
        if (
          responseJson.success == true
        ) {
          this.displayAlert(responseJson.message);
          this.SubmitFunctionNextForUpdate();
          Keyboard.dismiss();
        } else {
          this.displayAlert(responseJson.message);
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
        equipment_sale_row: row_no,
        category_seq: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.setState({
            PreHolder: responseJson.data,
            EquCat: responseJson.data.equip_catid,
            B_name: responseJson.data.brand_name,
            no_of_units: responseJson.data.equip_qty.toString(),
            pirce_per_equ: responseJson.data.equip_price,
            Comments: responseJson.data.equip_comments,

          });
          this.saveSeqNoEqu(responseJson.data.seq_no);
          this.receiveSeqNoEqu();
          Keyboard.dismiss();
        } else {
          this.saveSeqNoEqu(seq_no + 1);
          this.receiveSeqNoEqu();
          this.props.navigation.goBack();
          this.props.navigation.push("SaleAdEqupment");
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
        equip_sale_rowno: row_no,
        seq_no: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.saveSeqNoEqu(seq_no);
          this.receiveSeqNoEqu();
          this.displayAlert(responseJson.message);
          this.SubmitFunctionNextForUpdate();
          Keyboard.dismiss();
        } else {
          this.displayAlert(responseJson.message);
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
         // console.log( responseJson.data)
;        }).catch((error) => {
          console.error(error);
        }, 5000);
    }
    else {
      this.props.navigation.navigate('Login');
    }
  }

  saveAdid_equ(Adid_equ) {
    localstor.saveItem("Adid_equ", Adid_equ);
  }
  saveTitleEqu(TitleEqu) {
    localstor.saveItem("TitleEqu", TitleEqu);
  }
  saveRowNoEqu(RowNoEqu) {
    localstor.saveItem("RowNoEqu", RowNoEqu);
  }
  saveSeqNoEqu(SeqNoEqu) {
    localstor.saveItem("SeqNoEqu", SeqNoEqu);
  }
  saveDayEqu(DayEqu) {
    localstor.saveItem("DayEqu", DayEqu);
  }
  saveLang(Sellang) {
    localstor.saveItem('SelLang', Sellang);
  }

  receiveDayEqu() {
    localstor.retrieveItem("DayEqu").then(result => {
      if (result !== null) {
        this.setState({ DayEqu: result });
      } else {
      }
    });
  }
  receiveTitleEqu() {
    localstor.retrieveItem("TitleEqu").then(result => {
      if (result !== null) {
        this.setState({ Ad_Title: result });
      } else {
      }
    });
  }
  receiveAdid_equ() {
    localstor.retrieveItem("Adid_equ").then(result => {
      if (result !== null) {
        this.setState({ Adid_equ: result });
      } else {
        this.setState({ Adid_equ: null });
      }
    });
  }
  receiveRowNoEqu() {
    localstor.retrieveItem("RowNoEqu").then(result => {
      if (result !== null) {
        this.setState({ row_no: result });
      } else {
      }
    });
  }
  receiveSeqNoEqu() {
    localstor.retrieveItem("SeqNoEqu").then(result => {
      this.setState({ seq_no: result });
      // if (result !== null) {
      //   this.setState({ seq_no: result });
      // } else {
      // }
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

  removeDayEqu(e) {
    e.preventDefault();
    localstor.removeItem('DayEqu');
  }
  removeTitleEqu(e) {
    e.preventDefault();
    localstor.removeItem('TitleEqu');
  }
  removeAdid_equ(e) {
    e.preventDefault();
    localstor.removeItem('Adid_equ');
  }
  removeRowNoEqu(e) {
    e.preventDefault();
    localstor.removeItem('RowNoEqu');
  }
  removeSeqNoEqu(e) {
    e.preventDefault();
    localstor.removeItem('SeqNoEqu');
  }

  displayAlert = (msg) => {
    setTimeout(() => {
      Alert.alert(msg);
    }, 200)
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
             //return { uri: item.path, width: item.width, height: item.height, mime: item.mime };
            return { uri: item.path, name: `filename${i}.jpg`, type: item.mime };

          })
        });
        console.log(this.state.images_up);
      }).catch(e => console.log(e));
    }
  }

  componentDidMount() {

    const { navigation } = this.props;
    this.focusListener = navigation.addListener("didFocus", () => {
      this.setState(({ uniqueValue }) => ({
        uniqueValue: uniqueValue + 1
      }));
      this.setState({
        isLoading: true,
        DayEqu: "",
        EquCat: "",
        no_of_units: "",
        itm_desc:"",
        unit_:"",
        pirce_per_equ: "",
        Comments: "",
        Ad_Title: "",
        B_name: "",
        images_up: null
      });
      this.ShowAlertWithDelay();
      this.receiveLang();
      this.receiveToken();
      this.receiveAdid_equ();
      this.receiveSeqNoEqu();
      this.receiveRowNoEqu();
      this.receiveDayEqu();
      this.receiveTitleEqu();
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
              <Text style={styles.title}>{I18n.t("s_equpment")}</Text>
              {this.state.Adid_equ !== null ? (
                <View>
                  <Text style={styles.textitem}>
                    {I18n.t("title")} : {this.state.Ad_Title}
                  </Text>
                  <Text style={[styles.textitem, { width: "50%" }]}>
                    {I18n.t("day")}:{this.state.DayEqu} {I18n.t("month")}
                  </Text>
                </View>
              ) : null}

              {this.state.Adid_equ == null ? (
                <View style={{ flexDirection: "row" }}>
                  <Text style={[styles.textitem, { width: "50%" }]}>
                    {I18n.t("day")} *
                </Text>
                  <Text style={[styles.textitem, { width: "50%" }]}>
                    {I18n.t("title")} *
                </Text>
                </View>
              ) : null}

              {this.state.Adid_equ == null ? (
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
                        this.setState({ DayEqu: value })
                      }
                      value={this.state.DayEqu}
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
                <Text style={[styles.textitem, { width: "100%" }]}>
                  {I18n.t("equ_cate")} *
                </Text>
                
              </View>

              <View style={{ flexDirection: "row" }}>
                <View
                  style={[
                    styles.picker_Style,
                    { width: "100%" }
                  ]}
                >
                  <RNPickerSelect
                    placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                    items={this.state.PickerHolder["equip_cat"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                    onValueChange={(value) =>
                      this.setState({ EquCat: value })
                    }
                    value={this.state.EquCat}
                    ref={(el) => {
                      this.eqiupmentPicker = el;
                    }}
                    InputAccessoryView={this.InputAccessoryView}
                    useNativeAndroidPickerStyle={true}
                    Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                    style={{ ...pickerSelectStyles }}
                  />
                  
                </View>
                </View>
                      {/* EQPMNT */}
                      {this.state.EquCat == "EQPMNT" ? <View>
                      <View style={{ flexDirection: "row" }}>
                               <Text style={[styles.textitem]}>
                                  {I18n.t("equ_sbcat")}*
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
                            {this.state.EquCat == "EQU_FEED" ? <View>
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
                            {this.state.EquCat == "EQU_FERTI" ? <View>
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
                            {this.state.EquCat == "EQU_OTHR" ? <View>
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
                            {this.state.EquCat == "EQU_PHAR" ?  <View>
                            <View style={{ flexDirection: "row" }}>
                               <Text style={[styles.textitem]}>
                                  {I18n.t("equ_sbcat")}*
                              </Text>
                             </View>
                                <View style={styles.picker_Style}>
                                    <RNPickerSelect
                                        placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                                        items={this.state.PickerHolder["phar_subcat"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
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


                <View style={{ flexDirection: "row" }}>
                
                <Text style={[styles.textitem, { width: "50%" }]}>
                  {I18n.t("brand_name")} *
                </Text>
              </View>

              <View style={{ flexDirection: "row" }}>
                <TextInput
                  placeholder={I18n.t("brand_name")}
                  placeholderTextColor="#6F6E6E"
                  onChangeText={B_name => this.setState({ B_name })}
                  value={this.state.B_name}
                  style={[styles.txtinput, { width: "50%"}]}
                ></TextInput>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("item_desc")} </Text>
                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("unit")} </Text>
              </View> 
              <View style={{ flexDirection: 'row' }}>
                <TextInput
                  ref={'item_desc'}
                  returnKeyType='next'
                  blurOnSubmit={false}
                  onSubmitEditing={() => this.focusNextField('unit')}
                  placeholder={I18n.t("item_desc")}
                  placeholderTextColor="#6F6E6E"
                  maxLength={25}
                  onChangeText={itm_desc => this.setState({itm_desc })}
                  value={this.state.itm_desc}
                  style={[styles.txtinput, { width: '50%', marginRight: 5 }]}
                ></TextInput>

                <TextInput
                  ref={'unit'}
                  returnKeyType='next'
                  blurOnSubmit={false}
                  onSubmitEditing={() => this.focusNextField('unit_pri')}
                  placeholder={I18n.t("unit")}
                  placeholderTextColor="#6F6E6E"
                  maxLength={25}
                  onChangeText={unit_ => this.setState({ unit_ })}
                  value={this.state.unit_}
                  style={[styles.txtinput, { width: '50%', marginRight: 5 }]}
                ></TextInput>
              </View>      
                               
              <View style={{ flexDirection: 'row' }}>
                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("no_of_units")} *</Text>
                <Text style={[styles.textitem, { width: '50%' }]}>{I18n.t("unit_pri")} *</Text>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <TextInput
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
                  style={[styles.txtinput, { width: '50%', marginRight: 5 }]}
                ></TextInput>

                <NumberFormat
                  value={this.state.pirce_per_equ}
                  displayType={"text"}
                  thousandSeparator={true}
                  decimalSeparator={"."}
                  // prefix={"Rs."}
                  renderText={value => (
                    <TextInput
                      placeholder={I18n.t("unit_pri")}
                      returnKeyType="next"
                      onChangeText={pirce_per_equ => this.setState({ pirce_per_equ })}
                      value={value}
                      placeholderTextColor="#6F6E6E"
                      maxLength={13}
                      style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                      keyboardType="numeric"
                    />
                  )}
                />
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

              <View style={styles.ClickYes}>
                <Text style={styles.textitem}>{I18n.t("ad_equ_text")} </Text>
                <TouchableOpacity onPress={this.SubmitFunctionYes}>
                  <Text style={[styles.textitem, { marginLeft: -18, color: 'orange' }]} >{I18n.t("yes")}
                   </Text>
                </TouchableOpacity>
              </View>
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

              {/* <Text style={[styles.textitem, { color: 'orange' }]}
              // onPress={e => {
              //   this.removePro_Ser_type(e);
              // }}
              // onPress={e => {
              //   this.removeDayEqu(e);
              // }}
            // onPress={e => {
            //   this.removeAd_type(e);
            // }}
            // onPress={e => {
            //   this.removeRowNoEqu(e);
            // }}
            // onPress={e => {
            //   this.removeSeqNoEqu(e);
            // }}
            // onPress={e => {
            //   this.removeAdid_equ(e);
            // }}
            >Test</Text> */}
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

export default SaleAdEqupment;
