import AsyncStorage from '@react-native-community/async-storage';

class LocalStore {
    saveString(key, value) {
        try {
            AsyncStorage.setItem(key, value);
        } catch (error) {
            console.log('Error');
        }
    }

    receiveString(key) {
        var item = AsyncStorage.getItem(key);
        return item;
    }

    async saveItem(key, item) {
        try {
            await AsyncStorage.setItem(key, JSON.stringify(item));
        } catch (error) {
            console.log('Error');
        }
    }

    async retrieveItem(key) {
        var item = await AsyncStorage.getItem(key);
        return JSON.parse(item);
    }

    async removeItem(key) {
        try {
            await AsyncStorage.removeItem(key);
        } catch (error) {
            console.log('Error ' + error.value);
        }
    }

    async clear() {
        try {
            await AsyncStorage.clear();
        } catch (error) {
            console.log('Error ' + error.value);
        }
    }
}

export const localstor = new LocalStore();



// saveString() {
//     localstor.saveString('First', 'Raj Kumar');
//     alert("Saved");
// }

// receiveString() {
//     localstor.receiveString('First').then((result) => {
//         if (result !== null) {
//             alert("First: " + result);
//         } else {
//             alert("Not saved");
//         }
//     });
// }

// saveObject() {
//     var userData = { firstName: 'Rakesh', lastName: 'Vikash' }
//     localstor.saveItem('UserData', userData);
//     alert("Saved");
// }

// receiveObject() {
//     localstor.retrieveItem('UserData').then((result) => {
//         if (result !== null) {
//             alert("First Name: " + result.firstName);
//         } else {
//             alert("Not saved");
//         }
//     });
// }

// remove() {
//     localstor.removeItem('First');
// }

// clear() {
//     localstor.clear();
// }
