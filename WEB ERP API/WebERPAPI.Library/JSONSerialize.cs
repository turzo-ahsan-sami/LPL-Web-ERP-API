using System;
using System.Collections.Generic;
using System.Text;
using System.Web.Script.Serialization;

namespace WebERPAPI.Library
{
    public static class JSONSerialize
    {
        public static string ErrorMessage = "";

        public static string ObjectToJSONText(object obj)
        {
            try
            {
                ErrorMessage = "";
                return new JavaScriptSerializer().Serialize(obj);
            }
            catch (Exception ex)
            {
                ErrorMessage = ex.Message;
                return null;
            }
        }

        public static List<T> getJSON<T>(string JSONString)
        {
            try
            {
                ErrorMessage = "";
                string jsonString = DecodeBase64(JSONString);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<T> logs = ser.Deserialize<List<T>>(jsonString);

                return ser.Deserialize<List<T>>(jsonString);
            }
            catch (Exception ex)
            {
                ErrorMessage = ex.Message;
                return null;
            }
        }

        public static string EncodeBase64(string plainText)
        {
            try
            {
                ErrorMessage = "";
                var plainTextBytes = System.Text.Encoding.UTF8.GetBytes(plainText);
                return System.Convert.ToBase64String(plainTextBytes);
            }
            catch (Exception ex)
            {
                ErrorMessage = ex.Message;
                return null;
            }
        }

        public static string DecodeBase64(string EncodedString)
        {
            try
            {
                ErrorMessage = "";
                byte[] data = Convert.FromBase64String(EncodedString);
                return Encoding.UTF8.GetString(data);
            }
            catch (Exception ex)
            {
                ErrorMessage = ex.Message;
                return null;
            }
        }
    }
}