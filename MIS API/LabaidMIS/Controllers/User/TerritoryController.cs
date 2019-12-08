using LabaidMIS.Classes;
using LabaidMIS.Data.Repository;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers
{
    [Authorize]
    public class TerritoryController : ApiController
    {
        [HttpGet]
        [Route("~/api/territory/product/summary/{fromdate}/{todate}/{areaid}/{regionid}/{employeeid}")]
        public HttpResponseMessage getTerritoryProductSummary(string fromdate, string todate, string areaid, string regionid, string employeeid)
        {
            try
            {
                TerritoryRepositories territory = new TerritoryRepositories();
                List<TerritoryProduct> data = territory.getTerritoryProdcutSummary(fromdate, todate, areaid, regionid, employeeid);

                var result = data.GroupBy(d => d.TerritoryID).Select(d => d.FirstOrDefault()).OrderBy(d => d.TerritoryID).ToList();
                int totalRows = data.Count;
                string json = "", productId = "";

                json += "<thead><tr>";

                json += "<th>Product ID</th>";
                json += "<th style='text-align:left'>Product Name</th>";
                json += "<th>Pack Size</th>";

                for (int x = 0; x < result.Count; x++)
                {
                    json += "<th>" + result[x].TerritoryID.ToString() + " Qty</th>";
                    json += "<th>" + result[x].TerritoryID.ToString() + " Val</th>";
                }

                json += "<th>Total Qty</th>";

                json += "</tr></thead>";

                json += "<tbody>";

                decimal[] total = new decimal[result.Count * 2];
                int ft = 0;
                decimal totalQuantity = 0;

                for (int x = 0; x < data.Count; x++)
                {
                    if (data[x].ProductID.CompareTo(productId) != 0)
                    {
                        if (json.Length > 0) json += "</tr>";
                        json += "</tr>";
                        json += "<td>" + data[x].ProductID.ToString() + "</td>";
                        json += "<td style='min-width:140px;max-width:140px;text-align:left' >" + data[x].ProductName.ToString() + "</td>";
                        json += "<td style='min-width:80px;max-width:80px;'>" + data[x].PackSize.ToString() + "</td>";
                    }

                    productId = data[x].ProductID;

                    int t = 0;
                    ft = 0;
                    totalQuantity = 0;

                    for (int N = 0; N < result.Count; N++)
                    {
                        if ((x + t) < totalRows && result[N].TerritoryID.CompareTo(data[x + t].TerritoryID.ToString()) == 0 && data[x + t].ProductID.ToString().CompareTo(productId) == 0)
                        {
                            json += "<td style='min-width:50px;max-width:50px;'>" + Math.Round(data[x + t].SOrderQty, 0) + "</td>";
                            json += "<td style='min-width:50px;max-width:50px;'>" + Math.Ceiling(data[x + t].STotalTP) + "</td>";
                            totalQuantity += data[x + t].SOrderQty;

                            total[ft] += 0;
                            ft++;
                            total[ft] += Math.Round(data[x + t].STotalTP, 0);
                            ft++;

                            t++;
                        }
                        else
                        {
                            json += "<td style='min-width:50px;max-width:50px;' class='zero'>0</td>";
                            json += "<td style='min-width:50px;max-width:50px;' class='zero'>0</td>";

                            total[ft] += 0;
                            ft++;
                            total[ft] += 0;
                            ft++;
                        }
                    }

                    x = x + t - 1;

                    json += "<td>" + Math.Round(totalQuantity, 0) + "</td>";
                }

                json += "</tr></tbody><tfoot><tr>";

                json += "<td colspan='3' style='text-align:right'>Total =</td>";

                decimal reportValue = 0;

                for (int x = 0; x < result.Count * 2; x++)
                {
                    json += "<td>" + total[x] + "</td>";
                    reportValue += total[x];
                }

                json += "<td> " + reportValue + "</td>";
                json += "</tr></tfoot>";

                return Request.CreateResponse(HttpStatusCode.OK, json);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        // GET api/<controller>/5
        public string Get(int id)
        {
            return "value";
        }

        // POST api/<controller>
        public void Post([FromBody]string value)
        {
        }

        // PUT api/<controller>/5
        public void Put(int id, [FromBody]string value)
        {
        }

        // DELETE api/<controller>/5
        public void Delete(int id)
        {
        }
    }
}