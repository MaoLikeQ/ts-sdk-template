import Request from "@/utils/request";

export default class UserApi {
  @Request.get("/user/info")
  async name(params: any): Promise<any> {}
}
