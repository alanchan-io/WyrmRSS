use actix_web::web::{Data, Json, Path, Query};
use api_utils::context::WyrmContext;
use database::{
    models::{archive::PostArchive, settings::Settings},
    newtypes::PostId,
    utils::pagination::{PagedResponse, PaginationCursor},
    views::{archive::PostArchiveQuery, post::PostOrder},
};
use serde::Deserialize;
use wyrm_auth::authenticated_user::AuthenticatedUser;
use wyrm_utils::result::WyrmResult;

#[derive(Deserialize, ts_rs::TS)]
#[ts(optional_fields, export)]
pub struct ListPostArchive {
    pub page: Option<PaginationCursor>,
    pub search: Option<String>,
    pub order: Option<PostOrder>,
}

pub async fn get(
    user: AuthenticatedUser,
    path: Path<PostId>,
    ctx: Data<WyrmContext>,
) -> WyrmResult<Json<PostArchive>> {
    let post_id = path.into_inner();
    let archive = PostArchive::get(&ctx.db_pool, user.id, post_id).await?;
    Ok(Json(archive))
}

pub async fn list(
    user: AuthenticatedUser,
    query: Query<ListPostArchive>,
    ctx: Data<WyrmContext>,
) -> WyrmResult<Json<PagedResponse<Vec<PostArchive>>>> {
    let query = query.into_inner();

    let page_size = Settings::get(&ctx.db_pool, user.id).await?.page_size;

    let page = PostArchiveQuery {
        cursor: query.page,
        search: query.search,
        order: query.order,
    }
    .list(&ctx.db_pool, user.id, page_size)
    .await?;
    Ok(Json(page))
}
