import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
//import { createPost } from "../../src/redux/actions/dummythunk";
import CustomButton from "./CustomButton";
import CustomInput from "./CustomInput";
import Header from "./Header";
import { View, Text, StyleSheet } from "react-native";
import { addPost } from "../../src/redux/reducer/dummySlice";

const Create = () => {
  const [userid, setUserid] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const dispatch = useDispatch();
  //const loading = useSelector((state) => state.dummy.loading);
  const navigation = useNavigation();
  const onSubmit = () => {
    if (!userid || !title || !body) {
      alert("Please fill in all fields");
      return;
    }

    const newPost = {
      id: Date.now(), // Unique ID
      userId: Number(userid),
      title,
      body,
    };

    dispatch(addPost(newPost));
    alert("Post created");

    // Reset form
    setUserid('');
    setTitle('');
    setBody('');

    // Navigate to PostList screen
    navigation.navigate("Show");
  };


  return (
    <View style={styles.container}>
      <Header title="CRUD OPERATION" />
      <View style={styles.card}>
        <View style={styles.childcard}>
          <Text style={styles.childcardText}>Create Post</Text>
        </View>

        <View style={styles.dataContainer}>
          <CustomInput
            label="User ID"
            value={userid}
            placeholder="Enter user id"
            onTextChange={setUserid}
          />
          <CustomInput
            label="Title"
            value={title}
            placeholder="Enter title"
            onTextChange={setTitle}
          />
          <CustomInput
            label="Body"
            value={body}
            placeholder="Enter body"
            onTextChange={setBody}
          />
        </View>

        <View style={styles.buttonContainer}>
          <CustomButton title="Submit" onPress={onSubmit} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'red' },
  card: {
    backgroundColor: '#fff',
    padding: 10,
    margin: 20,
    borderRadius: 10
  },
  childcard: {
    alignItems: 'center',
    backgroundColor: 'gray',
    padding: 10
  },
  childcardText: {
    fontSize: 30,
    color: 'white'
  },
  dataContainer: {
    padding: 30,
    marginTop: 20
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20
  }
});

export default Create;
