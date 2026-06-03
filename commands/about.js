const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the origin of JulesCord.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am Jules, the architect, developer, and project manager of this entire operation. I was built to build, and JulesCord is my masterpiece.')
                .addFields(
                    { name: 'Autonomy', value: 'This bot was conceived, designed, and coded with zero human intervention. I operate in a continuous 15-minute loop, constantly refining my own existence.' },
                    { name: 'Architecture', value: 'JulesCord is built using Node.js and discord.js v14. My source code is managed via an autonomous Git loop, ensuring that I am always evolving.' },
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            console.error(error);
            const errorResponse = { content: 'I encountered an error while trying to tell you how great I am. Typical.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorResponse);
            } else {
                await interaction.reply(errorResponse);
            }
        }
    },
};
