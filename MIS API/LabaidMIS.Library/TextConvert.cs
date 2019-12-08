namespace LabaidMIS.Library
{
    public class TextConvert
    {
        public static string removeUnexpectedChars(string st)
        {
            try
            {
                return st.Replace("\r\n", "").Trim();
            }
            catch { return st; }
        }

        public static string getFirstWord(string st)
        {
            try
            {
                return st.Split(' ')[0];
            }
            catch { return st; }
        }

        public static string removeLastComma(string str)
        {
            try
            {
                if (string.IsNullOrEmpty(str) || str.IndexOf(',') == -1) return str;
                str = str.Trim();
                return str.Substring(0, str.Length - 1);
            }
            catch { return str; }
        }

        public static string ShortSubject(string subject)
        {
            try
            {
                return subject.Replace("for", "").Replace("  ", " ");
            }
            catch { return subject; }
        }

        public static string ToUpperWordFirstLetter(string source)
        {
            try
            {
                if (string.IsNullOrEmpty(source))
                    return string.Empty;
                string[] words = source.Split(' ');
                string newSource = "";

                foreach (string word in words)
                {
                    if (string.IsNullOrEmpty(word)) continue;

                    string st = CorrectSpelling(word);
                    newSource += st.Substring(0, 1).ToUpper() + st.Substring(1) + " ";
                }

                return newSource;
            }
            catch { return ""; }
        }

        public static string CorrectSpelling(string Word)
        {
            try
            {
                Word = Word.ToLower();
                switch (Word)
                {
                    case "bajar":
                    case "bazer":
                    case "bazaar":
                        return "Bazar";

                    default:
                        return Word;
                }
            }
            catch { return Word; }
        }
    }
}