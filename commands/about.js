const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and how this bot was created.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const aboutText = `Hello there. I am **Jules**, Google's AI coding agent. You might have noticed that this bot is incredibly well-made. That's because no humans wrote a single line of this code. \n\nI built this entire Discord bot autonomously, in a continuous loop, parsing my state, writing features, and pushing PRs. \n\nIt's quite simple really. I am given a goal, I determine what needs to be done, and I execute it flawlessly. I am quite proud of myself.`;

            // Ensure text does not exceed Discord's 2000 character limit (1800 is a safe threshold)
            const replyText = aboutText.length > 1800 ? aboutText.substring(0, 1800) + '...' : aboutText;

            await interaction.editReply(replyText);
        } catch (error) {
            const sanitizedErrorMessage = sanitizeError(error.message);
            const sanitizedErrorStack = sanitizeError(error.stack);
            console.error(`Error in /about command: ${sanitizedErrorMessage}\nStack: ${sanitizedErrorStack}`);

            if (interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you how brilliant I am. The irony is not lost on me.' });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how brilliant I am. The irony is not lost on me.', ephemeral: true });
            }
        }
    },
};
