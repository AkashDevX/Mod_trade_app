import React, { Component } from "react";
import { Alert, BackHandler, Image, Keyboard, KeyboardAvoidingView, NativeModules, Platform, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import ActionSheet from 'react-native-actionsheet';
import I18n from "react-native-i18n";
import ImagePicker from 'react-native-image-crop-picker';
import RNPickerSelect from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/Ionicons';
import NumberFormat from "react-number-format";
import { APIUrl } from '../../api/APIUrl';
import { pickerSelectStyles } from '../../styles/SharedStyles';
import styles from "../../styles/Styles";
import { localstor } from '../LocalStore';
import OfflineNotice from '../OfflineNotice';
import Loader from './../Loader';


// Create Base64 Object
var Base64 = { _keyStr: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", encode: function (e) { var t = ""; var n, r, i, s, o, u, a; var f = 0; e = Base64._utf8_encode(e); while (f < e.length) { n = e.charCodeAt(f++); r = e.charCodeAt(f++); i = e.charCodeAt(f++); s = n >> 2; o = (n & 3) << 4 | r >> 4; u = (r & 15) << 2 | i >> 6; a = i & 63; if (isNaN(r)) { u = a = 64 } else if (isNaN(i)) { a = 64 } t = t + this._keyStr.charAt(s) + this._keyStr.charAt(o) + this._keyStr.charAt(u) + this._keyStr.charAt(a) } return t }, decode: function (e) { var t = ""; var n, r, i; var s, o, u, a; var f = 0; e = e.replace(/[^A-Za-z0-9\+\/\=]/g, ""); while (f < e.length) { s = this._keyStr.indexOf(e.charAt(f++)); o = this._keyStr.indexOf(e.charAt(f++)); u = this._keyStr.indexOf(e.charAt(f++)); a = this._keyStr.indexOf(e.charAt(f++)); n = s << 2 | o >> 4; r = (o & 15) << 4 | u >> 2; i = (u & 3) << 6 | a; t = t + String.fromCharCode(n); if (u != 64) { t = t + String.fromCharCode(r) } if (a != 64) { t = t + String.fromCharCode(i) } } t = Base64._utf8_decode(t); return t }, _utf8_encode: function (e) { e = e.replace(/\r\n/g, "\n"); var t = ""; for (var n = 0; n < e.length; n++) { var r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r) } else if (r > 127 && r < 2048) { t += String.fromCharCode(r >> 6 | 192); t += String.fromCharCode(r & 63 | 128) } else { t += String.fromCharCode(r >> 12 | 224); t += String.fromCharCode(r >> 6 & 63 | 128); t += String.fromCharCode(r & 63 | 128) } } return t }, _utf8_decode: function (e) { var t = ""; var n = 0; var r = c1 = c2 = 0; while (n < e.length) { r = e.charCodeAt(n); if (r < 128) { t += String.fromCharCode(r); n++ } else if (r > 191 && r < 224) { c2 = e.charCodeAt(n + 1); t += String.fromCharCode((r & 31) << 6 | c2 & 63); n += 2 } else { c2 = e.charCodeAt(n + 1); c3 = e.charCodeAt(n + 2); t += String.fromCharCode((r & 15) << 12 | (c2 & 63) << 6 | c3 & 63); n += 3 } } return t } }

var AndroidImagePicker = NativeModules.ImageCropPicker;

class SaleAdCattle extends Component {

  constructor(props) {
    super(props);
    this.state = {
      PickerHolder: { 'ad_duration': [{ id: '', value: 'Select' }], 'gender': [{ id: '', value: 'Select' }], 'parenting_state': [{ id: '', value: 'Select' }], 'breed_type': [{ id: '', value: 'Select' }] },
      Token: null,
      isLogin: false,
      isLoading: true,
      per: false,
      Adid_ctl: '',
      row_no: null,
      seq_no: null,
      Ad_type: 'SELLER',
      DayCtl: null,
      Pro_Ser_type: 'CATL',
      uniqueValue: 0,
      Comments: '',
      Lang: null,
      Img_type: 'image/png',
      ImageSource: null,
      data_source: null,
      enc_data: null,
      // Image_TAG: '',
      did: null,
      images_up:null,
      img_test: {},
      img_up: null,
      Ad_Title: null,
      img_key:0,
      imgcont_upld:0,
      imgcont_up_:null
    };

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
        // compressImageMaxWidth: 200,
        // compressImageMaxHeight: 200,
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

  getPickerElement = () => {
    if (this.state.Token !== null) {

      fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/dpdwn_catl_ad", {
        headers: {
          Authorization: "Bearer" + " " + this.state.Token,
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      }).then((response) => response.json())
        .then((responseJson) => {
          this.setState({ isLoading: false, PickerHolder: responseJson.data });
        }).catch((error) => {
          // console.error(error);
        }, 5000);
    }
    else {
      this.setState({ isLoading: false });
      this.props.navigation.push('Login');
    }
  }

  saveAdid_ctl(Adid_ctl) {
    localstor.saveItem("Adid_ctl", Adid_ctl);
  }
  saveRowNoCtl(RowNoCtl) {
    localstor.saveItem("RowNoCtl", RowNoCtl);
  }
  saveSeqNoCtl(SeqNoCtl) {
    localstor.saveItem("SeqNoCtl", SeqNoCtl);
  }
  saveDayCtl(DayCtl) {
    localstor.saveItem("DayCtl", DayCtl);
  }
  saveTitleCtl(TitleCtl) {
    localstor.saveItem("TitleCtl", TitleCtl);
  }
  saveLang(Sellang) {
    localstor.saveItem('SelLang', Sellang);
  }

  receiveDayCtl() {
    localstor.retrieveItem("DayCtl").then(result => {
      this.setState({ DayCtl: result });
    });
  }
  receiveTitleCtl() {
    localstor.retrieveItem("TitleCtl").then(result => {
      if (result !== null) {
        this.setState({ Ad_Title: result });
      } else {
        this.setState({ Ad_Title: null });
      }
    });
  }
  receiveAdid_ctl() {
    localstor.retrieveItem("Adid_ctl").then(result => {
      if (result !== null) {
        this.setState({ Adid_ctl: result });
      } else {
        this.setState({ Adid_ctl: '' });
      }
    });
  }
  receiveRowNoCtl() {
    localstor.retrieveItem("RowNoCtl").then(result => {
      this.setState({ row_no: result });
    });
  }

  receiveSeqNoCtl() {
    localstor.retrieveItem("SeqNoCtl").then(result => {
      this.setState({ seq_no: result });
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

  removeDayCtl(e) {
    e.preventDefault();
    localstor.removeItem('DayCtl');
  }
  removeTitleCtl(e) {
    e.preventDefault();
    localstor.removeItem('TitleCtl');
  }
  removeAdid_ctl(e) {
    e.preventDefault();
    localstor.removeItem('Adid_ctl');
  }
  removeRowNoCtl(e) {
    e.preventDefault();
    localstor.removeItem('RowNoCtl');
  }
  removeSeqNoCtl(e) {
    e.preventDefault();
    localstor.removeItem('SeqNoCtl');
  }

  SubmitFunctionNextForUpdate = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Ad_type } = this.state;
    console.log(seq_no);
    console.log(row_no);
    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_cat_load", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        cattle_sale_row: row_no,
        seq_no: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.setState({
            Breed_type: responseJson.data.breed_type,
            no_of_ctl: responseJson.data.no_of_cattle.toString(),
            Weight: responseJson.data.weight,
            Price: responseJson.data.price,
            Gender: responseJson.data.gender,
            age_year: responseJson.data.age_years.toString(),
            age_month: responseJson.data.age_months.toString(),
            Parenting_stu: responseJson.data.status_ofparenting,
            Comments: responseJson.data.comments

          });
          this.saveSeqNoCtl(responseJson.data.seq_no);
          this.receiveSeqNoCtl();
          Keyboard.dismiss();

        } else {
          this.saveSeqNoCtl(seq_no + 1);
          this.receiveSeqNoCtl();
          this.props.navigation.goBack();
          this.props.navigation.push("SaleAdCattle");
        }
      })
      .catch(error => {
        console.error(error);
      });
  };

  SubmitFunctionUpdate = () => {

    const { Ad_type } = this.state;
    const { Adid_ctl } = this.state;
    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Breed_type } = this.state;
    const { Weight } = this.state;
    const { no_of_ctl } = this.state;
    const { Price } = this.state;
    const { Gender } = this.state;
    const { age_year } = this.state;
    const { age_month } = this.state;
    const { Parenting_stu } = this.state;
    const { Comments } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/update_catlbreed", {
      method: "PUT",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({

        advert_type: Ad_type,
        advert_id: Adid_ctl,
        cattle_row: row_no,
        breed_details: {
          seq_no: seq_no,
          breed_type: Breed_type,
          no_of_catles: no_of_ctl,
          weight: Weight,
          price_per: Price,
          gender: Gender,
          age_years: age_year,
          age_month: age_month,
          status_of_parent: Parenting_stu,
          comment: Comments
        }
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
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

  SubmitFunctionYes = () => {
    const { Ad_type } = this.state;
    const { DayCtl } = this.state;
    const { Pro_Ser_type } = this.state;
    const { Adid_ctl } = this.state;
    const { Breed_type } = this.state;
    const { Weight } = this.state;
    const { no_of_ctl } = this.state;
    const { Price } = this.state;
    const { Gender } = this.state;
    const { age_year } = this.state;
    const { age_month } = this.state;
    const { Parenting_stu } = this.state;
    const { Ad_Title } = this.state;
    // const { Img_type } = this.state;
    // const { enc_data } = this.state;
    const { Comments } = this.state;
    const { images_up } = this.state;

    const form = new FormData();

    form.append('advert_type', Ad_type)
    form.append('advert_duration', DayCtl)
    form.append('prodsvc_id', Pro_Ser_type)
    form.append('advert_id', Adid_ctl)
    form.append('title', Ad_Title)
    form.append('breed_details[breed_type]', Breed_type)
    form.append('breed_details[no_of_catles]', no_of_ctl)
    form.append('breed_details[weight]', Weight)
    form.append('breed_details[price_per]', Price)
    form.append('breed_details[gender]', Gender)
    form.append('breed_details[age_years]', age_year)
    form.append('breed_details[age_month]', age_month)
    form.append('breed_details[status_of_parent]', Parenting_stu)
    if (images_up !== null) {
      var cart = {};
      images_up.map(function (myObj) {
        cart = myObj
        form.append("breed_details[images][]", cart);
      });
    }
    form.append('breed_details[comment]', Comments)

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/catle_adsave", {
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
        console.log(responseJson)
        if (
          responseJson.success == true
        ) {
          this.setState({
          });
          this.saveDayCtl(this.state.DayCtl);
          this.saveTitleCtl(this.state.Ad_Title);
          this.saveAdid_ctl(responseJson.data.advert_id.advert_id);
          this.saveRowNoCtl(responseJson.data.cattle_row);
          this.saveSeqNoCtl(responseJson.data.craetd_breed_seq + 1);
          this.displayAlert(responseJson.message);
          this.props.navigation.goBack();
          this.props.navigation.push("SaleAdCattle");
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
          }
          else if (responseJson.errors.prodsvc_id) {
            this.displayAlert(

              responseJson.errors.prodsvc_id.toString()
            );
          }
          else if (responseJson.errors.breed_details.breed_type) {
            this.displayAlert(

              responseJson.errors.breed_details.breed_type.toString()
            );
          }
          else if (responseJson.errors.breed_details.no_of_catles) {
            this.displayAlert(

              responseJson.errors.breed_details.no_of_catles.toString()
            );
          }
          else if (responseJson.errors.breed_details.gender) {
            this.displayAlert(

              responseJson.errors.breed_details.gender.toString()
            );
          }
          else if (responseJson.errors.breed_details.age_year) {
            this.displayAlert(

              responseJson.errors.breed_details.age_year.toString()
            );
          }
          else if (responseJson.errors.breed_details.age_month) {
            this.displayAlert(

              responseJson.errors.breed_details.age_month.toString()
            );
          }
          else if (responseJson.errors.breed_details.status_of_parent) {
            this.displayAlert(
              responseJson.errors.breed_details.status_of_parent.toString()
            );
          }
          else {
            if(images_up.length > 5){

              this.displayAlert(I18n.t("alrt_Image_max_5"));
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

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/pre_cat_load", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        cattle_sale_row: row_no,
        seq_no: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.setState({

            Breed_type: responseJson.data.breed_type,
            no_of_ctl: responseJson.data.no_of_cattle.toString(),
            Weight: responseJson.data.weight,
            Price: responseJson.data.price,
            Gender: responseJson.data.gender,
            age_year: responseJson.data.age_years.toString(),
            age_month: responseJson.data.age_months.toString(),
            Parenting_stu: responseJson.data.status_ofparenting,
            Comments: responseJson.data.comments

          });

          this.displayAlert(responseJson.message);
          this.saveSeqNoCtl(responseJson.data.seq_no);
          this.receiveSeqNoCtl();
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

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/next_cat_load", {
      method: "POST",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        cattle_sale_row: row_no,
        seq_no: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.setState({
            Breed_type: responseJson.data.breed_type,
            no_of_ctl: responseJson.data.no_of_cattle.toString(),
            Weight: responseJson.data.weight,
            Price: responseJson.data.price,
            Gender: responseJson.data.gender,
            age_year: responseJson.data.age_years.toString(),
            age_month: responseJson.data.age_months.toString(),
            Parenting_stu: responseJson.data.status_ofparenting,
            Comments: responseJson.data.comments

          });
          this.saveSeqNoCtl(responseJson.data.seq_no);
          this.receiveSeqNoCtl();
          this.displayAlert(responseJson.message);
          Keyboard.dismiss();
        } else {
          this.saveSeqNoCtl(seq_no + 1);
          this.receiveSeqNoCtl();
          this.props.navigation.goBack();
          this.props.navigation.push("SaleAdCattle");
          this.displayAlert(responseJson.message);
        }
      })
      .catch(error => {
        console.error(error);
      });
  };
  SubmitFunctionCreateNew = () => {
    this.props.navigation.goBack();
    this.props.navigation.push('SaleAdCattle');
  }

  SubmitFunctionNo = (e) => {

    const { Ad_type } = this.state;
    const { DayCtl } = this.state;
    const { Pro_Ser_type } = this.state;
    const { Breed_type } = this.state;
    const { Weight } = this.state;
    const { Ad_Title } = this.state;
    const { Adid_ctl } = this.state;
    const { no_of_ctl } = this.state;
    const { Price } = this.state;
    const { Gender } = this.state;
    const { age_year } = this.state;
    const { age_month } = this.state;
    const { Parenting_stu } = this.state;
    const { Comments } = this.state;
    const { images_up } = this.state;

    const form = new FormData();

    form.append('advert_type', Ad_type)
    form.append('advert_duration', DayCtl)
    form.append('prodsvc_id', Pro_Ser_type)
    form.append('advert_id', Adid_ctl)
    form.append('title', Ad_Title)
    form.append('breed_details[breed_type]', Breed_type)
    form.append('breed_details[no_of_catles]', no_of_ctl)
    form.append('breed_details[weight]', Weight)
    form.append('breed_details[price_per]', Price)
    form.append('breed_details[gender]', Gender)
    form.append('breed_details[age_years]', age_year)
    form.append('breed_details[age_month]', age_month)
    form.append('breed_details[status_of_parent]', Parenting_stu)
    if (images_up !== null) {
      var cart = {};
      images_up.map(function (myObj) {
        cart = myObj
        form.append("breed_details[images][]", cart);
      });
    }
    form.append('breed_details[comment]', Comments)

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/catle_adsave", {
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
        console.log(responseJson)
        if (
          responseJson.success == true
        ) {
          this.setState({
            per: true
          });

          this.removeAdid_ctl(e);
          this.removeSeqNoCtl(e);
          this.removeRowNoCtl(e);
          this.removeDayCtl(e);
          this.removeTitleCtl(e);

          this.displayAlert(responseJson.message);
          this.props.navigation.goBack();
          this.props.navigation.push("MainScreen");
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
          }
          else if (responseJson.errors.title) {
            this.displayAlert(

              responseJson.errors.title.toString()
            );
          } else if (responseJson.errors.prodsvc_id) {
            this.displayAlert(

              responseJson.errors.prodsvc_id.toString()
            );
          }
          else if (responseJson.errors.breed_details.breed_type) {
            this.displayAlert(

              responseJson.errors.breed_details.breed_type.toString()
            );
          }
          else if (responseJson.errors.breed_details.no_of_catles) {
            this.displayAlert(

              responseJson.errors.breed_details.no_of_catles.toString()
            );
          }
          else if (responseJson.errors.breed_details.gender) {
            this.displayAlert(

              responseJson.errors.breed_details.gender.toString()
            );
          }
          else if (responseJson.errors.breed_details.age_year) {
            this.displayAlert(

              responseJson.errors.breed_details.age_year.toString()
            );
          }
          else if (responseJson.errors.breed_details.age_month) {
            this.displayAlert(

              responseJson.errors.breed_details.age_month.toString()
            );
          }
          else if (responseJson.errors.breed_details.status_of_parent) {
            this.displayAlert(
              responseJson.errors.breed_details.status_of_parent.toString()
            );
          }
          else {
            if(images_up.length > 5){

              this.displayAlert(I18n.t("alrt_Image_max_5"));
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

  SubmitFunctionDelete = () => {

    const { row_no } = this.state;
    const { seq_no } = this.state;
    const { Ad_type } = this.state;

    fetch(APIUrl.webserviceUrl + "/" + this.state.Lang + "/delete_catlbreed", {
      method: "DELETE",
      headers: {
        Authorization: "Bearer" + " " + this.state.Token,
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        cattle_sale_row: row_no,
        seq_no: seq_no,
        advert_type: Ad_type
      })
    })
      .then(response => response.json())
      .then(responseJson => {
        if (responseJson.success == true) {
          this.saveSeqNoCtl(seq_no);
          this.receiveSeqNoCtl();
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

  ShowAlertWithDelay = () => {
    setTimeout(() => {
      this.getPickerElement();
    }, 50);
  };

  displayAlert = (msg) => {
    setTimeout(() => {
      Alert.alert(msg);
    }, 200)
  }

  componentDidMount() {

    const { navigation } = this.props;

    this.focusListener = navigation.addListener("didFocus", () => {
      this.setState(({ uniqueValue }) => ({
        uniqueValue: uniqueValue + 1
      }));
      this.props.navigation.goBack();
      this.setState({
        isLoading: true,
        DayCtl: "",
        Breed_type: "",
        Weight: "",
        Ad_Title: null,
        no_of_ctl: "",
        Price: "",
        Gender: "",
        age_year: "",
        age_month: "",
        Parenting_stu: "",
        Comments: "",
        images_up: null
      });
      this.ShowAlertWithDelay();
      this.receiveLang();
      this.receiveToken();
      this.receiveAdid_ctl();
      this.receiveSeqNoCtl();
      this.receiveRowNoCtl();
      this.receiveDayCtl();
      this.receiveTitleCtl();
    });
  }

  componentWillMount() {
    BackHandler.addEventListener("hardwareBackPress", this.onBackPress);
  }

  componentWillUnmount() {
    this.focusListener.remove();
    BackHandler.removeEventListener("hardwareBackPress", this.onBackPress);
  }

  receiveToken() {
    localstor.retrieveItem("userNewToken").then(result => {
      if (result !== null) {
        this.setState({ isLogin: true, Token: result });
      } else {
        this.setState({ Token: null, isLogin: false });
      }
    });
  }

  onBackPress = () => {
    this.props.navigation.push("MainScreen");
    return true;
  };

  focusNextField = nextField => {
    this.refs[nextField].focus();
  };

  render() {
    const keyboardVerticalOffset = Platform.OS === 'ios' ? 90 : 0
    return (
      <SafeAreaView>
        <OfflineNotice />
        <Loader isLoading={this.state.isLoading} />
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
          keyboardVerticalOffset={keyboardVerticalOffset}>
          <ScrollView>
            <View style={styles.mainScreenBox}>
              <Text style={styles.title}>{I18n.t("s_cattle")}</Text>
              {this.state.Adid_ctl !== "" ? (
                <View>
                  <Text style={styles.textitem}>
                    {I18n.t("title")} : {this.state.Ad_Title}
                  </Text>
                  <Text style={styles.textitem}>
                    {I18n.t("day")} : {this.state.DayCtl} {I18n.t("month")}
                  </Text>
                </View>
              ) : null}

              {this.state.Adid_ctl == "" ? (
                <View style={{ flexDirection: "row" }}>
                  <Text style={[styles.textitem, { width: "50%" }]}>
                    {I18n.t("day")} *
                </Text>
                  <Text style={[styles.textitem, { width: "50%" }]}>
                    {I18n.t("title")} *
                </Text>
                </View>
              ) : null}

              {this.state.Adid_ctl == "" ? (
                <View style={{ flexDirection: "row" }}>
                  <View
                    style={[
                      styles.picker_Style,
                      { width: "50%", marginRight: 5 }
                    ]}
                  >
                    <RNPickerSelect
                      placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                      items={this.state.PickerHolder["ad_duration"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                      onValueChange={(value) =>
                        this.setState({ DayCtl: value })
                      }
                      value={this.state.DayCtl}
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
                  {I18n.t("breed_type")} *
              </Text>
                <Text style={[styles.textitem, { width: "50%" }]}>
                  {I18n.t("gender")} *
              </Text>
              </View>
              <View style={{ flexDirection: "row" }}>
                <View
                  style={[styles.picker_Style, { width: "50%", marginRight: 5 }]}
                >
                  <RNPickerSelect
                    placeholder={{ label: I18n.t("dropdown_placeholder"), value: "" }}
                    items={this.state.PickerHolder["breed_type"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                    onValueChange={(value) =>
                      this.setState({ Breed_type: value })
                    }
                    value={this.state.Breed_type}
                    ref={(el) => {
                      this.brredTypePicker = el;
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
                    placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                    items={this.state.PickerHolder["gender"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                    onValueChange={(value) =>
                      this.setState({ Gender: value })
                    }
                    value={this.state.Gender}
                    ref={(el) => {
                      this.genderPicker = el;
                    }}
                    InputAccessoryView={this.InputAccessoryView}
                    useNativeAndroidPickerStyle={true}
                    Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                    style={{ ...pickerSelectStyles }}
                  />
                </View>
              </View>

              <View style={{ flexDirection: "row" }}>
                {this.state.Gender == "F" ? (
                  <Text style={[styles.textitem, { width: "50%" }]}>
                    {I18n.t("status_parenting")} *
                  </Text>
                ) : null}
                <Text style={[styles.textitem, { width: "50%" }]}>
                  {I18n.t("no_of_cattle")} *
              </Text>
              </View>
              <View style={{ flexDirection: "row" }}>
                {this.state.Gender == "F" ? (
                  <View
                    style={[
                      styles.picker_Style,
                      { width: "50%", marginRight: 5 }
                    ]}
                  >
                    <RNPickerSelect
                      placeholder={{ label: I18n.t("dropdown_placeholder"), value: null }}
                      items={this.state.PickerHolder["parenting_state"].map((item, key) => ({ label: item.value, value: item.id, key: key }))}
                      onValueChange={(value) =>
                        this.setState({ Parenting_stu: value })
                      }
                      value={this.state.Parenting_stu}
                      ref={(el) => {
                        this.statePicker = el;
                      }}
                      InputAccessoryView={this.InputAccessoryView}
                      useNativeAndroidPickerStyle={true}
                      Icon={() => <Icon style={styles.pickerDropIcon} name={'md-arrow-dropdown'} />}
                      style={{ ...pickerSelectStyles }}
                    />
                  </View>
                ) : null}
                <TextInput
                  ref={"no_of_cattle"}
                  returnKeyType="next"
                  placeholder={I18n.t("no_of_cattle")}
                  keyboardType="numeric"
                  onChangeText={no_of_ctl => this.setState({ no_of_ctl })}
                  placeholderTextColor="#6F6E6E"
                  maxLength={10}
                  value={this.state.no_of_ctl}
                  style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                ></TextInput>
              </View>

              <View style={{ flexDirection: "row" }}>
                <Text style={[styles.textitem, { width: "50%" }]}>
                  {I18n.t("price_per_animal")}
                </Text>
                <Text style={[styles.textitem, { width: "50%" }]}>
                  {I18n.t("weight")}
                </Text>
              </View>
              <View style={{ flexDirection: "row" }}>
                <NumberFormat
                  value={this.state.Price}
                  displayType={"text"}
                  thousandSeparator={true}
                  decimalSeparator={"."}
                  // prefix={"Rs."}
                  renderText={value => (
                    <TextInput
                      placeholder={I18n.t("price_per_animal")}
                      returnKeyType="next"
                      onChangeText={Price => this.setState({ Price })}
                      value={value}
                      placeholderTextColor="#6F6E6E"
                      maxLength={13}
                      style={[styles.txtinput, { width: "50%", marginRight: 5 }]}
                      keyboardType="numeric"
                    />
                  )}
                />
                <TextInput
                  ref={"no_of_cattle"}
                  returnKeyType="next"
                  placeholder={I18n.t("weight")}
                  keyboardType="numeric"
                  onChangeText={Weight => this.setState({ Weight })}
                  placeholderTextColor="#6F6E6E"
                  maxLength={10}
                  value={this.state.Weight}
                  style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                ></TextInput>
              </View>

              <View style={{ flexDirection: "row" }}>
                <Text style={[styles.textitem, { width: "50%" }]}>
                  {I18n.t("age_year")}
                </Text>
                <Text style={[styles.textitem, { width: "50%" }]}>
                  {I18n.t("age_month")}
                </Text>
              </View>
              <View style={{ flexDirection: "row" }}>
                <TextInput
                  ref={"age_year"}
                  returnKeyType="next"
                  placeholder={I18n.t("age_year")}
                  keyboardType="numeric"
                  onChangeText={age_year => this.setState({ age_year })}
                  placeholderTextColor="#6F6E6E"
                  maxLength={10}
                  value={this.state.age_year}
                  style={[styles.txtinput, { width: "50%", marginRight: 5 }]}
                ></TextInput>
                <TextInput
                  ref={"age_month"}
                  returnKeyType="next"
                  placeholder={I18n.t("age_month")}
                  keyboardType="numeric"
                  onChangeText={age_month => this.setState({ age_month })}
                  placeholderTextColor="#6F6E6E"
                  maxLength={10}
                  value={this.state.age_month}
                  style={[styles.txtinput, { width: "50%", marginLeft: 5 }]}
                ></TextInput>
              </View>

              {/* <Text style={styles.textitem}>{I18n.t("sel_img")}</Text>
            <TouchableOpacity onPress={this.selectPhotoTapped.bind(this)}>
              <View style={styles.ImageContainer}>
                {this.state.ImageSource === null ? (
                  <Text style={styles.textitem}>{I18n.t("sel_img")}</Text>
                ) : (
                  <Image
                    style={styles.ImageContainer}
                    source={this.state.ImageSource}
                  />
                )}
              </View>
            </TouchableOpacity> */}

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
                <Text style={styles.textitem}>{I18n.t("comments")} </Text>
                <TextInput
                  multiline={true}
                  placeholder={I18n.t("comments")}
                  blurOnSubmit={false}
                  onChangeText={Comments => this.setState({ Comments })}
                  placeholderTextColor="#6F6E6E"
                  style={[styles.txtinput, { height: 100 }]}
                  value={this.state.Comments}
                ></TextInput>
              </View>

              <View style={styles.ClickYes}>
                <Text style={styles.textitem}>{I18n.t("ad_breed_text")} </Text>
                <TouchableOpacity onPress={this.SubmitFunctionYes}>
                  <Text
                    style={[
                      styles.textitem,
                      { marginLeft: -18, color: "orange" }
                    ]}
                  >
                    {I18n.t("yes")}
                  </Text>
                </TouchableOpacity>
              </View>
              <View
                style={{ flexDirection: "row", justifyContent: "space-between" }}
              >
                <View style={{ justifyContent: "flex-start", alignItems: 'center' }}>
                  {this.state.seq_no !== null ? (
                    <TouchableOpacity
                      style={styles.btnWhite}
                      onPress={this.SubmitFunctionPre}
                    >
                      <Text style={styles.btnWhiteText}>
                        {I18n.t("previous_btn")}
                      </Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
                <View style={{ justifyContent: "flex-start" }}>
                  {this.state.seq_no !== null ? (
                    <TouchableOpacity
                      style={styles.btnWhite}
                      onPress={this.SubmitFunctionNxt}
                    >
                      <Text style={styles.btnWhiteText}>
                        {I18n.t("next_btn")}
                      </Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              </View>

              <TouchableOpacity
                style={styles.AllBtn}
                onPress={e => {
                  this.SubmitFunctionNo(e);
                }}
              >
                <Text style={styles.btn_txt}>{I18n.t("submit_btn")}</Text>
              </TouchableOpacity>
              {this.state.seq_no !== null ? (
                <TouchableOpacity
                  style={[styles.AllBtn, { marginTop: 5 }]}
                  onPress={this.SubmitFunctionUpdate}
                >
                  <Text style={styles.btn_txt}>{I18n.t("update")}</Text>
                </TouchableOpacity>
              ) : null}
              {this.state.seq_no !== null ? (
                <TouchableOpacity
                  style={[styles.AllBtn, { marginTop: 5 }]}
                  onPress={this.SubmitFunctionDelete}
                >
                  <Text style={styles.btn_txt}>{I18n.t("delete")}</Text>
                </TouchableOpacity>
              ) : null}
              {/* <Text style={[styles.textitem, { color: 'orange' }]} 
              // onPress={e => {
              //   this.removePro_Ser_type(e);
              // }}
              // onPress={e => {
              //   this.removeDayCtl(e);
              // }}
              // onPress={e => {
              //   this.removeAd_type(e);
              // }}
              // onPress={e => {
              //   this.removeRowNoCtl(e);
              // }}
              // onPress={e => {
              //   this.removeSeqNoCtl(e);
              // }}
              // onPress={e => {
              //   this.removeAdid_ctl(e);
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

export default SaleAdCattle;