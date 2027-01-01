const router = require("express").Router();
const c = require("../controllers/memberController");

router.route("/").post(c.createMember).get(c.getMembers);
router
  .route("/:id")
  .get(c.getMember)
  .put(c.updateMember)
  .delete(c.deleteMember);

module.exports = router;
