using System;
using System.Collections.Generic;
using System.Text;
using System.Web.Script.Serialization;

namespace LabaidMIS.Library
{
    public static class JSONSerialize
    {
        public static List<T> getJSON<T>(string JSONString)
        {
            try
            {
                string jsonString = DecodeBase64(JSONString);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<T> logs = ser.Deserialize<List<T>>(jsonString);

                return ser.Deserialize<List<T>>(jsonString);
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public static string DecodeBase64(string EncodedString)
        {
            try
            {
                byte[] data = Convert.FromBase64String(EncodedString);
                return Encoding.UTF8.GetString(data);
            }
            catch { return ""; }
        }
    }
}