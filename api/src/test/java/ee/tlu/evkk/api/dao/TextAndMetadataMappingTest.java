package ee.tlu.evkk.api.dao;

import ee.tlu.evkk.api.IntegrationTest;
import ee.tlu.evkk.dal.dao.TextAddedDao;
import ee.tlu.evkk.dal.dao.TextDao;
import ee.tlu.evkk.dal.dto.TextAndMetadata;
import ee.tlu.evkk.dal.dto.TextMetadata;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;

import java.util.UUID;

import static java.util.UUID.randomUUID;
import static java.util.stream.Collectors.toList;
import static org.assertj.core.api.Assertions.assertThat;

/**
 * The "properties" column is JSON, mapped through the TextAndMetadata constructor.
 * It must not also be auto-mapped onto the List field (that reads it as an SQL array and fails).
 */
class TextAndMetadataMappingTest extends IntegrationTest {

  @Autowired
  private TextAddedDao textAddedDao;

  @Autowired
  private TextDao textDao;

  @Autowired
  private JdbcTemplate jdbcTemplate;

  @Test
  @DisplayName("Donated text (text_added) with properties is mapped from the JSON properties column")
  void textAddedDaoMapsJsonProperties() {
    String content = "test content " + randomUUID();
    UUID textId = insertTextWithTitle("core.text_added", "core.text_property_added", content);

    assertTitleAndContent(textAddedDao.findTextAndMetadataById(textId), content);
  }

  @Test
  @DisplayName("Corpus text (text) with properties is mapped from the JSON properties column")
  void textDaoMapsJsonProperties() {
    String content = "test content " + randomUUID();
    UUID textId = insertTextWithTitle("core.text", "core.text_property", content);

    assertTitleAndContent(textDao.findTextAndMetadataById(textId), content);
  }

  private UUID insertTextWithTitle(String textTable, String propertyTable, String content) {
    UUID textId = jdbcTemplate.queryForObject(
      "insert into " + textTable + " (content) values (?) returning id", UUID.class, content);
    jdbcTemplate.update(
      "insert into " + propertyTable + " (text_id, property_name, property_value) values (?, 'title', 'Test title')",
      textId);
    return textId;
  }

  private static void assertTitleAndContent(TextAndMetadata result, String content) {
    assertThat(result.getText()).isEqualTo(content);
    assertThat(result.getProperties().stream().map(TextMetadata::getPropertyValue).collect(toList()))
      .containsExactly("Test title");
  }
}
