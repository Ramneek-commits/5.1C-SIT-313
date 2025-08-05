import React, { useState } from 'react';
import {
    Form,
    Button,
    Radio,
    TextArea,
    Input,
    Container,
    Header,
    Label,
    Segment,
} from 'semantic-ui-react';

function PostTypeSelector({ postType, setPostType }) {
    return (
        <Form.Group inline>
            <label>Select Post Type:</label>
            <Form.Field
                control={Radio}
                label='Question'
                value='question'
                checked={postType === 'question'}
                onChange={() => setPostType('question')}
            />
            <Form.Field
                control={Radio}
                label='Article'
                value='article'
                checked={postType === 'article'}
                onChange={() => setPostType('article')}
            />
        </Form.Group>
    );
}

function QuestionForm({ formData, setFormData }) {
    return (
        <Form>
            <Form.Field
                control={Input}
                label='Question Title'
                placeholder='Enter question title'
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <Form.Field
                control={TextArea}
                label='Question Details'
                placeholder='Describe your question'
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            />
        </Form>
    );
}

function ArticleForm({ formData, setFormData }) {
    // Tags handling
    const [tagInput, setTagInput] = useState('');

    const addTag = () => {
        const newTag = tagInput.trim();
        if (
            newTag &&
            formData.tags.length < 3 &&
            !formData.tags.includes(newTag)
        ) {
            setFormData({
                ...formData,
                tags: [...formData.tags, newTag],
            });
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove) => {
        setFormData({
            ...formData,
            tags: formData.tags.filter((t) => t !== tagToRemove),
        });
    };

    // Allow adding tag on Enter key press
    const handleTagKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTag();
        }
    };

    return (
        <Form>
            <Form.Field
                control={Input}
                label='Title'
                placeholder='Enter a descriptive title'
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />

            <Form.Field
                control={TextArea}
                label='Abstract'
                placeholder='Enter a 1-paragraph abstract'
                value={formData.abstract}
                onChange={(e) => setFormData({ ...formData, abstract: e.target.value })}
                rows={3}
            />

            <Form.Field
                control={TextArea}
                label='Article Text'
                placeholder='Enter the article text'
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={7}
            />

            <Form.Field>
                <label>Tags</label>
                <Input
                    placeholder='Add up to 3 tags, press Enter to add'
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    disabled={formData.tags.length >= 3}
                />
                <Segment basic>
                    {formData.tags.map((tag) => (
                        <Label
                            key={tag}
                            color='blue'
                            style={{ marginBottom: '5px' }}
                            onRemove={() => removeTag(tag)}
                            as='a'
                            circular
                            tag
                        >
                            {tag}
                        </Label>
                    ))}
                </Segment>
            </Form.Field>
        </Form>
    );
}

export default function PostPage() {
    const [postType, setPostType] = useState('question');
    const [formData, setFormData] = useState({
        title: '',
        details: '', // for question
        abstract: '', // for article
        content: '', // for article
        tags: [], // for article
    });

    const handleSubmit = () => {
        console.log('Post Submitted:', { postType, formData });
        alert(`Submitted ${postType}:\n${JSON.stringify(formData, null, 2)}`);
    };

    // Validation for enabling Post button
    const isDisabled =
        postType === 'question'
            ? !formData.title.trim() || !formData.details.trim()
            : !formData.title.trim() ||
            !formData.abstract.trim() ||
            !formData.content.trim();

    return (
        <Container style={{ maxWidth: 700, marginTop: '2em' }}>
            <Header as='h2'>New Post</Header>

            <PostTypeSelector postType={postType} setPostType={setPostType} />

            <Header as='h4' style={{ marginTop: '1em' }}>
                What do you want to ask or share
            </Header>
            <p style={{ color: 'grey', fontSize: '0.9em' }}>
                This section is designed based on the type of the post. It could be
                developed by conditional rendering.{' '}
                {postType === 'article' && (
                    <span style={{ color: 'red' }}>
                        For post an article, the following section would be appeared.
                    </span>
                )}
            </p>

            {postType === 'question' && (
                <QuestionForm formData={formData} setFormData={setFormData} />
            )}
            {postType === 'article' && (
                <ArticleForm formData={formData} setFormData={setFormData} />
            )}

            <Button
                primary
                onClick={handleSubmit}
                disabled={isDisabled}
                style={{ marginTop: '1em' }}
            >
                Post
            </Button>
        </Container>
    );
}
