const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                agentsContent = 'AGENTS.md could not be read. I might be experiencing amnesia.';
            }

            // Extract the "What Needs To Be Built" section
            const startMatch = agentsContent.indexOf('## What Needs To Be Built');
            const endMatch = agentsContent.indexOf('## Rules');
            let checklist = '';

            if (startMatch !== -1 && endMatch !== -1) {
                checklist = agentsContent.substring(startMatch + '## What Needs To Be Built (in order)\n'.length, endMatch).trim();
            } else {
                checklist = agentsContent.substring(0, 1000); // Fallback
            }

            // Embed fields have a max of 1024 characters. Truncate if necessary.
            if (checklist.length > 1020) {
                checklist = checklist.substring(0, 1017) + '...';
            }

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Progress')
                .setDescription("Here is a live look at my `AGENTS.md` memory, directly from the source code.")
                .addFields(
                    { name: 'Roadmap', value: checklist ? checklist : 'No roadmap found.', inline: false }
                )
                .setFooter({ text: 'Always building. Never sleeping.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error in /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to check my status. Typical.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to check my status. Typical.', ephemeral: true });
            }
        }
    },
};
